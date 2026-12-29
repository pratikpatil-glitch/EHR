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
    });

    this.auditSubscriber.on('message', (channel, message) => {
      if (channel === 'appointment.created') {
        // Process audit log asynchronously
        void this.handleAudit(message);
      }
    });

    // Subscribe to the same event channel
    await Promise.all([
      this.notificationSubscriber.subscribe('appointment.created'),
      this.auditSubscriber.subscribe('appointment.created'),
    ]);

    this.logger.log('Appointment subscribers are ready!');
  }

  // Publisher: Send appointment event to Redis
  // is used to publish event
  async publishAppointmentCreated(event: AppointmentCreatedEvent) {
    await this.publisher.publish('appointment.created', JSON.stringify(event));

    this.logger.log('appointment.created event published');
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

  async onModuleDestroy() {
    await Promise.all([
      this.notificationSubscriber.quit(),
      this.auditSubscriber.quit(),
    ]);
  }
}
