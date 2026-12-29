import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsEnum,
  MinLength,
  MaxLength,
  IsEmail,
} from 'class-validator';

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export class CreatePatientDto {
  @ApiProperty({ example: 'Amit' })
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @ApiProperty({ example: 'Sharma' })
  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @ApiProperty({
    example: '1998-05-15',
    description: 'Patient date of birth',
  })
  @IsDateString()
  DOB!: string;

  @ApiProperty({
    enum: Gender,
    example: Gender.MALE,
  })
  @IsEnum(Gender)
  gender!: Gender;

  @ApiProperty({ example: '9876543210' })
  @IsString()
  @MinLength(10)
  @MaxLength(15)
  phone!: string;

  @ApiProperty({ example: 'amit@gmail.com' })
  @IsEmail()
  email!: string;
}
