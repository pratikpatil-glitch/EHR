import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

// Event data received from Redis Pub/Sub
interface AppointmentCreatedEvent {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
}

@Injectable()
export class AuditLogsService {
  private readonly logger = new Logger(AuditLogsService.name);

  constructor(private readonly prisma: PrismaService) {}

  // Save appointment creation activity in PostgreSQL
  async createAppointmentAuditLog(event: AppointmentCreatedEvent) {
    // Create a new AuditLog record
    const auditLog = await this.prisma.auditLog.create({
      data: {
        // No actor ID is provided by the current event
        userId: null,

        // What action happened?
        action: 'APPOINTMENT_CREATED',

        // Which entity was affected?
        entity: 'Appointment',

        // Which appointment was affected?
        entityId: event.appointmentId,

        // Additional information about this activity
        details: {
          patientId: event.patientId,
          doctorId: event.doctorId,
          appointmentDate: event.appointmentDate,
          appointmentTime: event.appointmentTime,
        },
      },
    });

    this.logger.log(`Audit log saved: ${auditLog.auditLogId}`);

    return auditLog;
  }
}


