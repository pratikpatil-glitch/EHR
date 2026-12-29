import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { DoctorsService } from './doctors.service.js';
import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { FindDoctorsQueryDto } from './dto/find-doctors-query.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Doctors')
@ApiBearerAuth()
@Controller('doctors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a doctor profile' })
  @ApiResponse({ status: 201, description: 'Doctor created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only ADMIN can create doctors' })
  @ApiResponse({ status: 409, description: 'Doctor email already exists' })
  create(@Body() CreateDoctorDto: CreateDoctorDto) {
    return this.doctorsService.create(CreateDoctorDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get all doctors with search and filters' })
  @ApiResponse({ status: 200, description: 'Doctors retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  findAll(@Query() query: FindDoctorsQueryDto) {
    return this.doctorsService.findAll(query);
  }

  @Get(':doctorId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get a doctor by doctor ID' })
  @ApiParam({
    name: 'doctorId',
    description: 'Doctor UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Doctor retrieved successfully' })
  @ApiResponse({ status: 400, description: 'Invalid doctor UUID' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  findOne(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.doctorsService.findOne(doctorId);
  }

  @Patch(':doctorId')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update doctor information' })
  @ApiParam({
    name: 'doctorId',
    description: 'Doctor UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Doctor updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid doctor UUID or input' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only ADMIN can update doctors' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  update(
    @Param('doctorId', ParseUUIDPipe) doctorId: string,
    @Body() data: UpdateDoctorDto,
  ) {
    return this.doctorsService.update(doctorId, data);
  }

  @Delete(':doctorId')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a doctor' })
  @ApiParam({
    name: 'doctorId',
    description: 'Doctor UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Doctor deleted successfully' })
  @ApiResponse({ status: 400, description: 'Invalid doctor UUID' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only ADMIN can delete doctors' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  remove(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.doctorsService.remove(doctorId);
  }
}
