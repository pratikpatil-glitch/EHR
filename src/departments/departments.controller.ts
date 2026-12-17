import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';
import { DepartmentsService } from './departments.service.js';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  create(@Body() data: CreateDepartmentDto) {
    return this.departmentsService.create(data);
  }

  @Get()
  findAll() {
    return this.departmentsService.findAll();
  }

  // GET /departments/:id/doctors
  @Get(':id/doctors')
  findDoctorsByDepartment(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.findDoctorsByDepartment(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateDepartmentDto,
  ) {
    return this.departmentsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.remove(id);
  }
}
