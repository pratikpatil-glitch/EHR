import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PatientsService } from './patients.service.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('patients')
@UseGuards(RolesGuard)
export class PatientsController {
  constructor(private patientsService: PatientsService) {}

  // @Get()
  // header(@Req() request: Request) {
  //   console.log(request.headers);
  // }

  // CREATE
  @Post()
  create(@Body() data: CreatePatientDto) {
    return this.patientsService.create(data);
  }

  // GET ALL
  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  findAll() {
    return this.patientsService.findAll();
  }

  // GET one
  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    // it check Valid UUID
    return this.patientsService.findOne(id);
  }

  //UPDATE
  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdatePatientDto,
  ) {
    return this.patientsService.update(id, data);
  }

  // DELETE
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.patientsService.remove(id);
  }
}
