import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';
import { CreateAppoitmentsDto } from './dto/create-appoitments.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appoitments.dto.js';

@Controller('appointments')
export class AppointmentsController {
  constructor(private appointmentService: AppointmentsService) {}

  // CREATE
  @Post()
  create(@Body() data: CreateAppoitmentsDto) {
    return this.appointmentService.create(data);
  }

  // GET ALL
  @Get()
  findAll() {
    return this.appointmentService.findAll();
  }

  // GET SINGLE
  @Get('id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.appointmentService.findOne(id);
  }

  // UPADTE
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateAppoitmentsDto,
  ) {
    return this.appointmentService.update(id, data);
  }

  // DELETE
  @Delete('id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.appointmentService.remove(id);
  }
}
