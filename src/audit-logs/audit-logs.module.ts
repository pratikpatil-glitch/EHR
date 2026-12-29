import { Module } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service.js';

// Use the same PrismaModule import path as your existing modules
import { PrismaModule } from '../prisma.module.js';

@Module({
  imports: [PrismaModule], // Makes PrismaService available
  providers: [AuditLogsService], // Register audit logs service
  exports: [AuditLogsService], // Allow EventsModule to use it
})
export class AuditLogsModule {}
