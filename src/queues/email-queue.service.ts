import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import { Queue } from 'bullmq';
import { EmailJobData } from './email-job.interface.js';

// Name of our BullMQ queue
export const EMAIL_QUEUE = 'email-queue';

@Injectable()
export class EmailQueueService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(EmailQueueService.name);

  // Create BullMQ queue using the existing Redis server
  private readonly emailQueue = new Queue<EmailJobData>(EMAIL_QUEUE, {
    connection: {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT || 6379),
      maxRetriesPerRequest: null,
    },
  });

  async onModuleInit() {
    // Wait until Redis connection is ready
    await this.emailQueue.waitUntilReady();
    this.logger.log('BullMQ Email Queue connected to Redis');
  }

  // Common retry options for email jobs
  private getEmailJobOptions() {
    return {
      // Retry failed jobs up to 3 attempts
      attempts: 3,

      // Wait longer between retries
      backoff: {
        type: 'exponential',
        delay: 5000,
      },

      // Keep the latest 100 completed jobs
      removeOnComplete: 100,
      removeOnFail: 500,
    };
  }
  // Add immediate confirmation email job
  async addConfirmationEmail(data: EmailJobData) {
    await this.emailQueue.add(
      'appointment-confirmation',
      data,
      this.getEmailJobOptions(),
    );

    this.logger.log('Confirmation email job added');
  }

  // Add appointment update confirmation email
  async addUpdateEmail(data: EmailJobData) {
    await this.emailQueue.add(
      'appointment-updated',
      data,
      this.getEmailJobOptions(),
    );

    this.logger.log('Appointment update email job added');
  }

  // Add appointment cancellation email job
  async addCancellationEmail(data: EmailJobData) {
    await this.emailQueue.add(
      'appointment-cancelled',
      data,
      this.getEmailJobOptions(),
    );
    this.logger.log('Appointment cancellation email job added');
  }

  // Remove existing reminder jobs for this appointment
  async removeReminderEmail(appointmentId: string) {
    // Find jobs in states where they can still be removed
    const jobs = await this.emailQueue.getJobs([
      'delayed',
      'waiting',
      // 'paused',
      'completed',
      'failed',
    ]);

    for (const job of jobs) {
      // Remove only the reminder belonging to this appointment
      if (
        job.name === 'appointment-reminder' &&
        job.data.appointmentId === appointmentId
      ) {
        await job.remove();

        this.logger.log(
          `Old reminder job removed for appointment: ${appointmentId}`,
        );
      }
    }
  }

  // Add delayed appointment reminder job
  async addReminderEmail(data: EmailJobData) {
    // Remove the old reminder before scheduling a new one
    await this.removeReminderEmail(data.appointmentId);

    // Appointment date is stored as UTC midnight.
    // Extract its calendar date without changing the date.
    const datePart = data.appointmentDate.slice(0, 10);

    // Interpret appointmentTime in India Standard Time (UTC+05:30)
    const appointmentDateTime = new Date(
      `${datePart}T${data.appointmentTime}:00+05:30`,
    );

    // Calculate reminder time: 24 hours before appointment
    const reminderTime = appointmentDateTime.getTime() - 24 * 60 * 60 * 1000;

    // 3 minutes before appointment
    // const reminderTime = appointmentDateTime.getTime() - 4 * 60 * 1000;

    // Calculate how long BullMQ should wait
    const delay = reminderTime - Date.now();

    // Do not schedule reminders for past or near appointments
    if (delay <= 0) {
      this.logger.warn(
        'Reminder not scheduled because reminder time has passed',
      );
      return;
    }

    // Add delayed reminder job to BullMQ
    await this.emailQueue.add('appointment-reminder', data, {
      delay,

      // Retry failed reminder jobs
      attempts: 3,

      backoff: {
        type: 'exponential',
        delay: 5000,
      },

      removeOnComplete: 100,
      removeOnFail: 500,
    });

    this.logger.log('Appointment reminder job added');
  }

  async onModuleDestroy() {
    // Close BullMQ queue connection when application stops
    await this.emailQueue.close();
  }
}
