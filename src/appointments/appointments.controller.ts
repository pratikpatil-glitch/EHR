import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';

import { AppointmentsService } from './appointments.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appointment.dto.js';
import { FindAppointmentsQueryDto } from './dto/find-appointments-query.dto.js';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  create(@Body() data: CreateAppointmentDto) {
    return this.appointmentsService.create(data);
  }

  @Get()
  findAll(@Query() query: FindAppointmentsQueryDto) {
    return this.appointmentsService.findAll(query);
  }

  @Get('patient/:patientId')
  findByPatient(@Param('patientId', ParseUUIDPipe) patientId: string) {
    return this.appointmentsService.findByPatient(patientId);
  }

  @Get('doctor/:doctorId')
  findByDoctor(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.appointmentsService.findByDoctor(doctorId);
  }

  @Get('date/:date')
  findByDate(@Param('date') date: string) {
    return this.appointmentsService.findByDate(date);
  }

  @Patch(':appointmentId/cancel')
  cancel(@Param('appointmentId', ParseUUIDPipe) appointmentId: string) {
    return this.appointmentsService.cancel(appointmentId);
  }

  @Get(':appointmentId')
  findOne(@Param('appointmentId', ParseUUIDPipe) appointmentId: string) {
    return this.appointmentsService.findOne(appointmentId);
  }

  @Patch(':appointmentId')
  update(
    @Param('appointmentId', ParseUUIDPipe) appointmentId: string,
    @Body() data: UpdateAppoitmentsDto,
  ) {
    return this.appointmentsService.update(appointmentId, data);
  }
}
