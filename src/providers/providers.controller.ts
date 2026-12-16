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
import { ProvidersService } from './providers.service.js';
import { CreateProviderDto } from './dto/create-provider.dto.js';
import { UpdateProviderDto } from './dto/update-provider.dto.js';

@Controller('providers')
export class ProvidersController {
  constructor(private providersService: ProvidersService) {}

  // CREATE
  @Post()
  create(@Body() data: CreateProviderDto) {
    return this.providersService.create(data);
  }

  // GET ALL
  @Get()
  findAll() {
    return this.providersService.findAll();
  }

  // GET SINGLE WITH APPO
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.providersService.findOne(id);
  }

  // GET PROVIDER APPOINTMENTS
  @Get(':id/appointments')
  getAppointments(@Param('id', ParseUUIDPipe) id: string) {
    return this.providersService.getAppointments(id);
  }

  // UPDATE
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateProviderDto,
  ) {
    return this.providersService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.providersService.remove(id);
  }
}
