import {
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateAppoitmentsDto {
  @IsDateString()
  appointmentDate!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsUUID()
  providerId!: string;
}
