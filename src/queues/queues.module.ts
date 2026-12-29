import { Module } from '@nestjs/common';

import { EmailQueueService } from './email-queue.service.js';
import { EmailProcessorService } from './email-processor.service.js';
import { EmailModule } from '../email/email.module.js';

@Module({
  imports: [EmailModule],
  providers: [
    EmailQueueService, // Adds jobs to Redis queue
    EmailProcessorService, // Processes jobs in background
  ],
  exports: [EmailQueueService, EmailProcessorService],
})
export class QueuesModule {}
