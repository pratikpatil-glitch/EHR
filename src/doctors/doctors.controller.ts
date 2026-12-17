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
} from '@nestjs/common';
import { DoctorsService } from './doctors.service.js';
import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { FindDoctorsQueryDto } from './dto/find-doctors-query.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Post()
  create(@Body() CreateDoctorDto: CreateDoctorDto) {
    return this.doctorsService.create(CreateDoctorDto);
  }

  @Get()
  findAll(@Query() query: FindDoctorsQueryDto) {
    return this.doctorsService.findAll(query);
  }

  @Get(':doctorId')
  findOne(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.doctorsService.findOne(doctorId);
  }

  @Patch(':doctorId')
  update(
    @Param('doctorId', ParseUUIDPipe) doctorId: string,
    @Body() data: UpdateDoctorDto,
  ) {
    return this.doctorsService.update(doctorId, data);
  }

  @Delete(':doctorId')
  remove(@Param('doctorId', ParseUUIDPipe) doctorId: string) {
    return this.doctorsService.remove(doctorId);
  }
}
