import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { EmailQueueService } from '../queues/email-queue.service.js';

// Event data received from Redis Pub/Sub
interface AppointmentCreatedEvent {
  appointmentId: string;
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
}
