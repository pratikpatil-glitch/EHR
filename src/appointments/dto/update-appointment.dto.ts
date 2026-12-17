import { PartialType } from '@nestjs/mapped-types';
import { CreateAppointmentDto } from './create-appointment.dto.js';


export class UpdateAppoitmentsDto extends PartialType(CreateAppointmentDto) {}
