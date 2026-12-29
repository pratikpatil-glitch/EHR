import { ApiProperty } from '@nestjs/swagger';

export class AuthUserResponseDto {
  @ApiProperty({ example: 'user-123' })
  id: string;

  @ApiProperty({ example: 'Amit' })
  firstName: string;

  @ApiProperty({ example: 'Sharma' })
  lastName: string;

  @ApiProperty({ example: 'amit@gmail.com' })
  email: string;

  @ApiProperty({ example: 'PATIENT' })
  role: string;
}
