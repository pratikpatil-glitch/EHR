import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

import { Redis } from 'ioredis';
import { RedisService } from '../redis/redis.service.js';

export interface AppointmentCreatedEvent {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

@Injectable()
export class AppointmentEventsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AppointmentEventsService.name);   //name: appointment.created or any

  // 3 Redis clients
  private publisher: Redis;
  private notificationSubscriber: Redis;
  private auditSubscriber: Redis;

  constructor(private readonly redisService: RedisService) {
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
        this.handleNotification(message);
      }
    });

    this.auditSubscriber.on('message', (channel, message) => {
      if (channel === 'appointment.created') {
        this.handleAudit(message);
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
  private handleNotification(message: string) {
    const event = JSON.parse(message);

    this.logger.log(
      `Notification received for appointment: ${event.appointmentId}`,
    );

    // Next: Send confirmation email
  }

  // Audit subscriber
  private handleAudit(message: string) {
    const event = JSON.parse(message);

    this.logger.log(
      `Audit event received for appointment: ${event.appointmentId}`,
    );

    // Next: Save activity in Audit Logs
  }

  async onModuleDestroy() {
    await Promise.all([
      this.notificationSubscriber.quit(),
      this.auditSubscriber.quit(),
    ]);
  }
}
