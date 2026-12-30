import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { AppointmentCancelledEvent } from '../events/appointment-events.service.js';

// Event data received from Redis Pub/Sub
interface AppointmentCreatedEvent {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

interface AppointmentUpdatedEvent {
  appointmentId: string;
  previousPatientId: string;
  previousDoctorId: string;
  previousAppointmentDate: string;
  previousAppointmentTime: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

@Injectable()
export class AuditLogsService {
  private readonly logger = new Logger(AuditLogsService.name);

  constructor(private readonly prisma: PrismaService) {}

  // Save appointment creation activity in PostgreSQL
  async createAppointmentAuditLog(event: AppointmentCreatedEvent) {
    // Create a new AuditLog record
    const auditLog = await this.prisma.auditLog.create({
      data: {
        // No actor ID is provided by the current event
        userId: null,

        // What action happened?
        action: 'APPOINTMENT_CREATED',

        // Which entity was affected?
        entity: 'Appointment',

        // Which appointment was affected?
        entityId: event.appointmentId,

        // Additional information about this activity
        details: {
          patientId: event.patientId,
          doctorId: event.doctorId,
          appointmentDate: event.appointmentDate,
          appointmentTime: event.appointmentTime,
        },
      },
    });

    this.logger.log(`Audit log saved: ${auditLog.auditLogId}`);

    return auditLog;
  }

  // Save appointment update activity in PostgreSQL
  async createAppointmentUpdateAuditLog(event: AppointmentUpdatedEvent) {
    const auditLog = await this.prisma.auditLog.create({
      data: {
        // Current event does not contain the logged-in actor ID
        userId: null,

        action: 'APPOINTMENT_UPDATED',
        entity: 'Appointment',
        entityId: event.appointmentId,

        // Store both previous and updated appointment details
        details: {
          previous: {
            patientId: event.previousPatientId,
            doctorId: event.previousDoctorId,
            appointmentDate: event.previousAppointmentDate,
            appointmentTime: event.previousAppointmentTime,
          },
          updated: {
            patientId: event.patientId,
            doctorId: event.doctorId,
            appointmentDate: event.appointmentDate,
            appointmentTime: event.appointmentTime,
          },
        },
      },
    });

    this.logger.log(`Appointment update audit saved: ${auditLog.auditLogId}`);

    return auditLog;
  }

  // Save appointment cancellation activity in AuditLog table
  async createAppointmentCancellationAuditLog(
    event: AppointmentCancelledEvent,
  ) {
    const auditLog = await this.prisma.auditLog.create({
      data: {
        userId: null,
        action: 'APPOINTMENT_CANCELLED',
        entity: 'Appointment',
        entityId: event.appointmentId,
        details: {
          patientId: event.patientId,
          doctorId: event.doctorId,
          appointmentDate: event.appointmentDate,
          appointmentTime: event.appointmentTime,
          status: 'CANCELLED',
        },
      },
    });

    this.logger.log(
      `Appointment cancellation audit saved: ${auditLog.auditLogId}`,
    );

    return auditLog;
  }
}
