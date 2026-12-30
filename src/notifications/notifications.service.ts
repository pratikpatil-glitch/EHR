import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { EmailQueueService } from '../queues/email-queue.service.js';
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
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly emailQueue: EmailQueueService,
  ) {}

  // Save appointment notification in PostgreSQL
  async createAppointmentNotification(event: AppointmentCreatedEvent) {
    // Find the patient and get their linked User account ID
    const patient = await this.prisma.patient.findUnique({
      where: {
        id: event.patientId,
      },
      select: {
        userId: true,
        firstName: true,
        lastName: true,
        email: true,
      },
    });

    // Stop if patient or linked User account is missing
    if (!patient || !patient.userId) {
      throw new Error('Patient or linked User account not found');
    }

    // Create notification record in the Notification table
    const notification = await this.prisma.notification.create({
      data: {
        userId: patient.userId,
        appointmentId: event.appointmentId,
        type: 'APPOINTMENT_CONFIRMED',
        subject: 'Appointment Confirmation',
        message: `Your appointment is booked for ${event.appointmentDate} at ${event.appointmentTime}.`,
        status: 'PENDING',
      },
    });

    this.logger.log(`Notification saved: ${notification.notificationId}`);

    // Step 4: Prepare email job data
    const emailData = {
      appointmentId: event.appointmentId,
      patientName: `${patient.firstName} ${patient.lastName}`,
      email: patient.email,
      appointmentDate: event.appointmentDate,
      appointmentTime: event.appointmentTime,
    };

    // Step 5: Add immediate appointment confirmation email job
    await this.emailQueue.addConfirmationEmail(emailData);

    // Step 6: Schedule appointment reminder 24 hours before appointment
    await this.emailQueue.addReminderEmail(emailData);

    this.logger.log(
      `Confirmation and reminder jobs scheduled for ${patient.email}`,
    );

    return notification;
  }

  // Save appointment update notification in PostgreSQL
  async createAppointmentUpdateNotification(event: AppointmentUpdatedEvent) {
    // Find the patient linked to this appointment
    const patient = await this.prisma.patient.findUnique({
      where: { id: event.patientId },
      select: { userId: true, firstName: true, lastName: true, email: true },
    });

    if (!patient || !patient.userId) {
      throw new Error('Patient or linked User account not found');
    }

    // Create a notification for the updated appointment
    const notification = await this.prisma.notification.create({
      data: {
        userId: patient.userId,
        appointmentId: event.appointmentId,
        type: 'APPOINTMENT_UPDATED',
        subject: 'Appointment Updated',
        message: `Your appointment has been updated to ${event.appointmentDate} at ${event.appointmentTime}.`,
        status: 'PENDING',
      },
    });

    // Prepare email data using updated appointment details
    const emailData = {
      appointmentId: event.appointmentId,
      patientName: `${patient.firstName} ${patient.lastName}`,
      email: patient.email,
      appointmentDate: event.appointmentDate,
      appointmentTime: event.appointmentTime,
    };

    // Add appointment update email to BullMQ
    await this.emailQueue.addUpdateEmail(emailData);

    // Remove old reminder and schedule a new reminder
    // based on the updated appointment date and time
    await this.emailQueue.addReminderEmail(emailData);

    this.logger.log(
      `Update email and new reminder scheduled for ${patient.email}`,
    );

    this.logger.log(
      `Appointment update notification saved: ${notification.notificationId}`,
    );

    return notification;
  }

  // Save cancellation notification and schedule cancellation email
  async createAppointmentCancellationNotification(
    event: AppointmentCancelledEvent,
  ) {
    // Find patient and linked User account
    const patient = await this.prisma.patient.findUnique({
      where: {
        id: event.patientId,
      },
      select: {
        userId: true,
        firstName: true,
        lastName: true,
        email: true,
      },
    });

    if (!patient || !patient.userId) {
      throw new Error('Patient or linked User account not found');
    }

    // Save cancellation notification in PostgreSQL
    const notification = await this.prisma.notification.create({
      data: {
        userId: patient.userId,
        appointmentId: event.appointmentId,
        type: 'APPOINTMENT_CANCELLED',
        subject: 'Appointment Cancelled',
        message: `Your appointment scheduled for ${event.appointmentDate} at ${event.appointmentTime} has been cancelled.`,
        status: 'PENDING',
      },
    });

    this.logger.log(
      `Cancellation notification saved: ${notification.notificationId}`,
    );

    // Prepare cancellation email data
    const emailData = {
      appointmentId: event.appointmentId,
      patientName: `${patient.firstName} ${patient.lastName}`,
      email: patient.email,
      appointmentDate: event.appointmentDate,
      appointmentTime: event.appointmentTime,
    };

    // Remove pending reminder for this appointment
    await this.emailQueue.removeReminderEmail(event.appointmentId);

    // Add cancellation email job to BullMQ
    await this.emailQueue.addCancellationEmail(emailData);

    this.logger.log(`Cancellation email job scheduled for ${patient.email}`);
  }
}
