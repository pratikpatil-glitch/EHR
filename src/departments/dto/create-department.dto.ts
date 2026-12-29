import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateDepartmentDto {
  @ApiProperty({
    example: 'Cardiology',
    description: 'Department name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    example: 'Department for heart-related treatments',
    description: 'Department description',
  })
  @IsOptional()
  @IsString()
  description?: string;
}
