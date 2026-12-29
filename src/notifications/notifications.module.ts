import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service.js';

// Import the module that provides and exports PrismaService.
// Use the same PrismaModule import path as your existing modules.
import { PrismaModule } from '../prisma.module.js';
import { QueuesModule } from '../queues/queues.module.js';

@Module({
  imports: [
    PrismaModule, // Makes PrismaService available
    QueuesModule, // Makes EmailQueueService available
  ],
  providers: [NotificationsService], // Register notification service
  exports: [NotificationsService], // Allow EventsModule to use it
})
export class NotificationsModule {}
