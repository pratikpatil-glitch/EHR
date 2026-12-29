import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'pratik.admin@hospital.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'admin@123',
    description: 'User password',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
