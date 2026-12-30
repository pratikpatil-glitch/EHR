import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

import { Redis } from 'ioredis';
import { RedisService } from '../redis/redis.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

export interface AppointmentCreatedEvent {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

// Event data published when an appointment is updated
export interface AppointmentUpdatedEvent {
  appointmentId: string;

  // Previous appointment details
  previousPatientId: string;
  previousDoctorId: string;
  previousAppointmentDate: string;
  previousAppointmentTime: string;

  // Updated appointment details
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

// Event data published when an appointment is cancelled
export interface AppointmentCancelledEvent {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

@Injectable()
export class AppointmentEventsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AppointmentEventsService.name); //name: appointment.created or any

  // 3 Redis clients
  private publisher: Redis;
  private notificationSubscriber: Redis;
  private auditSubscriber: Redis;

  constructor(
    private readonly redisService: RedisService,
    private readonly notificationsService: NotificationsService,
    private readonly auditLogsService: AuditLogsService,
  ) {
    this.publisher = this.redisService.getClient();

    // Separate Redis connections for subscribers
    this.notificationSubscriber = this.publisher.duplicate();
    this.auditSubscriber = this.publisher.duplicate();
  }

  // onModuleInit() method call automaticallly when application start
  async onModuleInit() {
    // Listen for appointment events
    this.notificationSubscriber.on('message', (channel, message) => {
      if (channel === 'appointment.created') {
        // Process notification asynchronously
        void this.handleNotification(message);
      }

      if (channel === 'appointment.updated') {
        void this.handleUpdateNotification(message);
      }

      if (channel === 'appointment.cancelled') {
        void this.handleCancellationNotification(message);
      }
    });

    this.auditSubscriber.on('message', (channel, message) => {
      if (channel === 'appointment.created') {
        // Process audit log asynchronously
        void this.handleAudit(message);
      }

      if (channel === 'appointment.updated') {
        void this.handleUpdateAudit(message);
      }
      if (channel === 'appointment.cancelled') {
        void this.handleCancellationAudit(message);
      }
    });

    // Subscribe to the same event channel
    await Promise.all([
      this.notificationSubscriber.subscribe(
        'appointment.created',
        'appointment.updated',
        'appointment.cancelled',
      ),
      this.auditSubscriber.subscribe(
        'appointment.created',
        'appointment.updated',
        'appointment.cancelled',
      ),
    ]);

    this.logger.log('Appointment subscribers are ready!');
  }

  // Publisher: Send appointment event to Redis
  // is used to publish event
  async publishAppointmentCreated(event: AppointmentCreatedEvent) {
    await this.publisher.publish('appointment.created', JSON.stringify(event));

    this.logger.log('appointment.created event published');
  }

  // Publish appointment.updated event through Redis
  async publishAppointmentUpdated(event: AppointmentUpdatedEvent) {
    await this.publisher.publish('appointment.updated', JSON.stringify(event));
    this.logger.log('appointment.updated event published');
  }

  // Publish appointment.cancelled event through Redis
  async publishAppointmentCancelled(event: AppointmentCancelledEvent) {
    await this.publisher.publish(
      'appointment.cancelled',
      JSON.stringify(event),
    );
    this.logger.log('appointment.cancelled event published');
  }

  // Notification subscriber
  private async handleNotification(message: string) {
    try {
      // Convert Redis message into JavaScript object
      const event: AppointmentCreatedEvent = JSON.parse(message);

      // Save notification in PostgreSQL
      await this.notificationsService.createAppointmentNotification(event);

      this.logger.log(
        `Notification processed for appointment: ${event.appointmentId}`,
      );
    } catch (error) {
      // Log error if notification processing fails
      this.logger.error('Notification processing failed', error);
    }
  }

  // Process appointment update notification
  private async handleUpdateNotification(message: string) {
    try {
      const event: AppointmentUpdatedEvent = JSON.parse(message);

      // Save update notification in PostgreSQL
      await this.notificationsService.createAppointmentUpdateNotification(
        event,
      );
      this.logger.log(`Update notification processed: ${event.appointmentId}`);
    } catch (error) {
      this.logger.error('Update notification processing failed', error);
    }
  }

  // Process appointment cancellation notification
  private async handleCancellationNotification(message: string) {
    try {
      const event: AppointmentCancelledEvent = JSON.parse(message);

      await this.notificationsService.createAppointmentCancellationNotification(
        event,
      );

      this.logger.log(
        `Cancellation notification processed: ${event.appointmentId}`,
      );
    } catch (error) {
      this.logger.error('Cancellation notification processing failed', error);
    }
  }

  // Audit subscriber
  private async handleAudit(message: string) {
    try {
      const event: AppointmentCreatedEvent = JSON.parse(message);

      // Save audit log in PostgreSQL
      await this.auditLogsService.createAppointmentAuditLog(event);

      this.logger.log(
        `Audit event received for appointment: ${event.appointmentId}`,
      );
    } catch (error) {
      // Log error if audit processing fails
      this.logger.error('Audit processing failed', error);
    }
  }

  // Process appointment update audit log
  private async handleUpdateAudit(message: string) {
    try {
      const event: AppointmentUpdatedEvent = JSON.parse(message);

      // save update activity in PostgreSQL
      await this.auditLogsService.createAppointmentUpdateAuditLog(event);

      this.logger.log(`Update audit log processed: ${event.appointmentId}`);
    } catch (error) {
      this.logger.error('Update audit processing failed', error);
    }
  }

  // Process appointment cancellation audit log
  private async handleCancellationAudit(message: string) {
    try {
      const event: AppointmentCancelledEvent = JSON.parse(message);

      await this.auditLogsService.createAppointmentCancellationAuditLog(event);

      this.logger.log(`Cancellation audit processed: ${event.appointmentId}`);
    } catch (error) {
      this.logger.error('Cancellation audit processing failed', error);
    }
  }

  async onModuleDestroy() {
    await Promise.all([
      this.notificationSubscriber.quit(),
      this.auditSubscriber.quit(),
    ]);
  }
}
