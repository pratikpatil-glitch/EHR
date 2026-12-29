import { IsString, MinLength } from 'class-validator';
import { CreateDoctorDto } from '../../doctors/dto/create-doctor.dto.js';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDoctorAccountDto extends CreateDoctorDto {
  @ApiProperty({
    example: 'Doctor@123',
    description: 'Initial password for the doctor account',
    minLength: 8,
  })
  @IsString()
  @MinLength(8)
  password!: string;
}
