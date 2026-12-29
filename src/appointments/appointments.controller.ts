import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import { AppointmentsService } from './appointments.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appointment.dto.js';
import { FindAppointmentsQueryDto } from './dto/find-appointments-query.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Appointments')
@ApiBearerAuth()
@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Create a new appointment' })
  @ApiResponse({ status: 201, description: 'Appointment created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid appointment data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Patient or doctor not found' })
  create(@Body() data: CreateAppointmentDto) {
    return this.appointmentsService.create(data);
  }

  // GET /appointments
  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get all appointments with optional status filter' })
  @ApiResponse({
    status: 200,
    description: 'Appointments retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  findAll(@Query() query: FindAppointmentsQueryDto) {
    return this.appointmentsService.findAll(query);
  }

  // GET /appointments/patient/:patientId
  @Get('patient/:patientId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get appointments by patient ID' })
  @ApiParam({
    name: 'patientId',
    description: 'Patient UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'Patient appointments retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid patient UUID' })
  @ApiResponse({ status: 404, description: 'Patient not found' })
  findByPatient(@Param('patientId', ParseUUIDPipe) patientId: string) {
    return this.appointmentsService.findByPatient(patientId);
  }

  // GET /appointments/doctor/:doctorId
  @Get('doctor/:doctorId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get appointments by doctor ID' })
  @ApiParam({
    name: 'doctorId',
    description: 'Doctor UUID (doctorId field)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'Doctor appointments retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid doctor UUID' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  findByDoctor(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.appointmentsService.findByDoctor(doctorId);
  }

  // GET /appointments/date/:date
  @Get('date/:date')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get appointments by date' })
  @ApiParam({
    name: 'date',
    description: 'Appointment date in YYYY-MM-DD format',
    example: '2026-12-21',
  })
  @ApiResponse({
    status: 200,
    description: 'Appointments retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid date format' })
  findByDate(@Param('date') date: string) {
    return this.appointmentsService.findByDate(date);
  }

  // PATCH /appointments/:appointmentId/cancel
  @Patch(':appointmentId/cancel')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Cancel an appointment' })
  @ApiParam({
    name: 'appointmentId',
    description: 'Appointment UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'Appointment cancelled successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid appointment UUID' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  cancel(@Param('appointmentId', ParseUUIDPipe) appointmentId: string) {
    return this.appointmentsService.cancel(appointmentId);
  }

  @Get(':appointmentId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get an appointment by ID' })
  @ApiParam({
    name: 'appointmentId',
    description: 'Appointment UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'Appointment retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid appointment UUID' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  findOne(@Param('appointmentId', ParseUUIDPipe) appointmentId: string) {
    return this.appointmentsService.findOne(appointmentId);
  }

  @Patch(':appointmentId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Update appointment information' })
  @ApiParam({
    name: 'appointmentId',
    description: 'Appointment UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Appointment updated successfully' })
  @ApiResponse({
    status: 400,
    description: 'Invalid appointment UUID or input',
  })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  update(
    @Param('appointmentId', ParseUUIDPipe) appointmentId: string,
    @Body() data: UpdateAppoitmentsDto,
  ) {
    return this.appointmentsService.update(appointmentId, data);
  }
}
