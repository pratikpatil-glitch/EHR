import { Module } from '@nestjs/common';
import { RedisModule } from '../redis/redis.module.js';
import { AppointmentEventsService } from './appointment-events.service.js';

@Module({
  imports: [RedisModule],
  providers: [AppointmentEventsService],
  exports: [AppointmentEventsService],
})
export class EventsModule {}
