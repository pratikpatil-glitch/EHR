import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class FindDoctorsQueryDto {
  @ApiPropertyOptional({
    example: 'Rahul',
    description: 'Search doctors by name',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'Cardiology',
    description: 'Filter doctors by specialization',
  })
  @IsOptional()
  @IsString()
  specialization?: string;
}
