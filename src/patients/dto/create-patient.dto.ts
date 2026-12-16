import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsEnum,
  MinLength,
  MaxLength,
  IsEmail,
} from 'class-validator';

enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsDateString()
  DOB!: string;

  @IsEnum(Gender)
  gender!: Gender;

  @IsString()
  @MinLength(10)
  @MaxLength(15)
  phone!: string;

  @IsEmail()
  email!: string;
}
