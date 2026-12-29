import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { EmailJobData } from './email-job.interface.js';
import { Worker, Job } from 'bullmq';

import { EMAIL_QUEUE } from './email-queue.service.js';
import { EmailService } from '../email/email.service.js';

@Injectable()
export class EmailProcessorService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(EmailProcessorService.name);

  private worker: Worker<EmailJobData>;

  constructor(private readonly emailService: EmailService) {}

  onModuleInit() {
    // Create BullMQ Worker to process email jobs
    this.worker = new Worker<EmailJobData>(
      EMAIL_QUEUE,

      // This function executes whenever a job is received
      async (job: Job<EmailJobData>) => {
        // Process confirmation email
        if (job.name === 'appointment-confirmation') {
          // Send actual confirmation email
          await this.emailService.sendConfirmationEmail(job.data);
        }

        // Process appointment reminder
        if (job.name === 'appointment-reminder') {
          // Send actual reminder email
          await this.emailService.sendReminderEmail(job.data);
        }
      },

      // Worker connects to the same Redis server
      {
        connection: {
          host: process.env.REDIS_HOST || '127.0.0.1',
          port: Number(process.env.REDIS_PORT || 6379),
          maxRetriesPerRequest: null,
        },
      },
    );

    // Log when a job completes
    this.worker.on('completed', (job) => {
      this.logger.log(`Job completed: ${job.name}`);
    });

    // Log when a job fails
    this.worker.on('failed', (job, error) => {
      this.logger.error(`Job failed: ${job?.name} - ${error.message}`);
    });

    this.logger.log('BullMQ Email Worker started');
  }

  // Confirmation email job processor
  private async sendConfirmationEmail(data: EmailJobData) {
    this.logger.log(`Processing confirmation email for ${data.email}`);

    // Next step: Send actual email using SMTP
    this.logger.log(`Appointment confirmed: ${data.appointmentId}`);
  }

  // Reminder email job processor
  private async sendReminderEmail(data: EmailJobData) {
    this.logger.log(`Processing appointment reminder for ${data.email}`);

    // Next step: Send actual reminder email using SMTP
    this.logger.log(`Reminder for appointment: ${data.appointmentId}`);
  }

  async onModuleDestroy() {
    // Stop worker and close its Redis connection
    await this.worker.close();
  }
}
