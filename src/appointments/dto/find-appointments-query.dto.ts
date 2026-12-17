import { IsEnum, IsOptional } from 'class-validator';
import { AppointmentStatus } from '../../generated/prisma/enums.js';

export class FindAppointmentsQueryDto {
  @IsOptional()
  @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;
}
