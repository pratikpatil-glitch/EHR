import { PartialType } from '@nestjs/swagger';
import { CreateAppointmentDto } from './create-appointment.dto.js';

export class UpdateAppoitmentsDto extends PartialType(CreateAppointmentDto) {}
