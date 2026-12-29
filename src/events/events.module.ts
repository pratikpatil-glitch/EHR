import { Module } from '@nestjs/common';
import { RedisModule } from '../redis/redis.module.js';
import { AppointmentEventsService } from './appointment-events.service.js';
import { NotificationsModule } from '../notifications/notifications.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [RedisModule, NotificationsModule, AuditLogsModule],
  providers: [AppointmentEventsService],
  exports: [AppointmentEventsService],
})
export class EventsModule {}
