import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appointment.dto.js';
import { FindAppointmentsQueryDto } from './dto/find-appointments-query.dto.js';
import { AppointmentEventsService } from '../events/appointment-events.service.js';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly appointmentEvents: AppointmentEventsService,
  ) {}

  // Convert date string into Date object
  private toAppointmentDate(date: string): Date {
    // Check date follows YYYY-MM-DD format:  Example: 2026-12-20
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException('Date must be in YYYY-MM-DD format');
    }

    // Convert string into Date object: UTC time
    const parsed = new Date(`${date}T00:00:00.000Z`);

    // Check whether the date is actually valid
    // Example: 2026-15-40 is not a valid date
    if (
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== date
    ) {
      throw new BadRequestException('Invalid appointment date');
    }

    // Return the valid Date object
    return parsed;
  }

  // Check whether patient and doctor exist
  private async validatePatientAndDoctor(patientId: string, doctorId: string) {
    // Find patient
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    // Find doctor
    const doctor = await this.prisma.doctor.findUnique({
      where: { doctorId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }
  }

  // Check whether patient or doctor already has an appointment
  private async checkTimeConflict(
    doctorId: string,
    patientId: string,
    appointmentDate: Date,
    appointmentTime: string,
    excludeAppointmentId?: string,
  ) {
    // Search for an existing appointment
    const conflict = await this.prisma.appointment.findFirst({
      where: {
        // Check the same doctor, patient, date, time
        doctorId,
        patientId,
        appointmentDate,
        appointmentTime,

        // Ignore cancelled appointments
        status: {
          not: 'CANCELLED',
        },

        // Check doctor conflict OR patient conflict
        OR: [{ doctorId }, { patientId }],

        // If we are updating an appointment, ignore that same (currently updating appoinments) appointment and check others time , date ...
        // so it does not conflict with itself.
        ...(excludeAppointmentId
          ? {
              NOT: {
                appointmentId: excludeAppointmentId,
              },
            }
          : {}),
      },
    });

    // If an existing appointment is found,
    // return a conflict error
    if (conflict) {
      throw new ConflictException(
        'This patient or doctor already has an appointment at this date and time',
      );
    }
  }

  // 1. Book Appointment
  async create(data: CreateAppointmentDto) {
    const {
      patientId,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
      status,
    } = data;

    // check patient and doctor is valid
    await this.validatePatientAndDoctor(patientId, doctorId);

    // convert date in proper format
    const date = this.toAppointmentDate(appointmentDate);

    // check the existing appoinments which are in same time or not
    await this.checkTimeConflict(doctorId, patientId, date, appointmentTime);

    // Step 1: Save appointment in PostgreSQL
    const appointment = await this.prisma.appointment.create({
      data: {
        patientId,
        doctorId,
        appointmentDate: date,
        appointmentTime,
        reason,
        status: status ?? 'SCHEDULED',
      },
      include: {
        patient: true,
        doctor: {
          include: {
            department: true,
          },
        },
      },
    });

    // Step 2: Publish appointment.created event in Redis
    await this.appointmentEvents.publishAppointmentCreated({
      appointmentId: appointment.appointmentId,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      appointmentDate: appointment.appointmentDate.toISOString(),
      appointmentTime: appointment.appointmentTime,
    });

    return appointment;
  }

  // Get All Appointments
  async findAll(query: FindAppointmentsQueryDto) {
    return this.prisma.appointment.findMany({
      where: query.status
        ? {
            status: query.status,
          }
        : {},
      include: {
        patient: true,
        doctor: {
          include: {
            department: true,
          },
        },
      },
      orderBy: [{ appointmentDate: 'asc' }, { appointmentTime: 'asc' }],
    });
  }

  // Get Appointment By UUID
  async findOne(appointmentId: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { appointmentId },
      include: {
        patient: true,
        doctor: {
          include: {
            department: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    return appointment;
  }

  // 4. Update Appointment
  async update(appointmentId: string, data: UpdateAppoitmentsDto) {
    // Step 1: Find existing appointment
    const existingAppointment = await this.prisma.appointment.findUnique({
      where: { appointmentId },
    });

    if (!existingAppointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (existingAppointment.status === 'CANCELLED') {
      throw new BadRequestException('Cancelled appointments cannot be updated');
    }

    if (existingAppointment.status === 'COMPLETED') {
      throw new BadRequestException('Completed appointments cannot be updated');
    }

    // Step 2: Prepare updated values
    // Use updated values if provided, otherwise use existing values
    const patientId = data.patientId ?? existingAppointment.patientId;
    const doctorId = data.doctorId ?? existingAppointment.doctorId;

    //
    const date = data.appointmentDate
      ? this.toAppointmentDate(data.appointmentDate)
      : existingAppointment.appointmentDate;

    const appointmentTime =
      data.appointmentTime ?? existingAppointment.appointmentTime;

    // Step 3: Validate patient and doctor if changed
    if (data.patientId || data.doctorId) {
      await this.validatePatientAndDoctor(patientId, doctorId);
    }

    // Step 4: Check whether the new slot conflicts with another appointment
    await this.checkTimeConflict(
      doctorId,
      patientId,
      date,
      appointmentTime,
      appointmentId,
    );

    // Step 5: Update appointment in PostgreSQL
    const updatedAppointment = await this.prisma.appointment.update({
      where: { appointmentId },
      data: {
        patientId: data.patientId,
        doctorId: data.doctorId,
        appointmentDate: date,
        appointmentTime,
        reason: data.reason,
        status: data.status,
      },
      include: {
        patient: true,
        doctor: {
          include: {
            department: true,
          },
        },
      },
    });

    // Step 6: Publish appointment.updated event through Redis
    await this.appointmentEvents.publishAppointmentUpdated({
      appointmentId: (await updatedAppointment).appointmentId,

      // Previous values for audit tracking
      previousPatientId: existingAppointment.patientId,
      previousDoctorId: existingAppointment.doctorId,
      previousAppointmentDate:
        existingAppointment.appointmentDate.toISOString(),
      previousAppointmentTime: existingAppointment.appointmentTime,

      // Updated values for notification and audit
      patientId: updatedAppointment.patientId,
      doctorId: updatedAppointment.doctorId,
      appointmentDate: updatedAppointment.appointmentDate.toISOString(),
      appointmentTime: updatedAppointment.appointmentTime,
    });

    return updatedAppointment;
  }

  // 5. Cancel Appointment
  async cancel(appointmentId: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { appointmentId },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (appointment.status === 'CANCELLED') {
      throw new BadRequestException('Appointment is already cancelled');
    }

    if (appointment.status === 'COMPLETED') {
      throw new BadRequestException(
        'Completed appointments cannot be cancelled',
      );
    }

    // Update appointment status in PostgreSQL
    const cancelledAppointment = await this.prisma.appointment.update({
      where: { appointmentId },
      data: {
        status: 'CANCELLED',
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    // Publish cancellation event through Redis Pub/Sub
    await this.appointmentEvents.publishAppointmentCancelled({
      appointmentId: cancelledAppointment.appointmentId,
      patientId: cancelledAppointment.patientId,
      doctorId: cancelledAppointment.doctorId,
      appointmentDate: cancelledAppointment.appointmentDate.toISOString(),
      appointmentTime: cancelledAppointment.appointmentTime,
    });

    return cancelledAppointment;
  }

  // 6. Get Appointments By Patient
  async findByPatient(patientId: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return this.prisma.appointment.findMany({
      where: { patientId },
      include: {
        doctor: {
          include: {
            department: true,
          },
        },
      },
      orderBy: {
        appointmentDate: 'desc',
      },
    });
  }

  // 7. Get Appointments By Doctor
  async findByDoctor(doctorId: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { doctorId },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    return this.prisma.appointment.findMany({
      where: { doctorId },
      include: {
        patient: true,
      },
      orderBy: {
        appointmentDate: 'desc',
      },
    });
  }

  // 8. Get Appointments By Date
  async findByDate(dateString: string) {
    const date = this.toAppointmentDate(dateString);

    return this.prisma.appointment.findMany({
      where: {
        appointmentDate: date,
      },
      include: {
        patient: true,
        doctor: {
          include: {
            department: true,
          },
        },
      },
      orderBy: {
        appointmentTime: 'asc',
      },
    });
  }
}
