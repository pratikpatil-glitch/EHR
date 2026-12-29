import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';
import { DepartmentsService } from './departments.service.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Departments')
@ApiBearerAuth()
@Controller('departments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new department' })
  @ApiResponse({ status: 201, description: 'Department created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Only ADMIN can create departments',
  })
  @ApiResponse({ status: 409, description: 'Department name already exists' })
  create(@Body() data: CreateDepartmentDto) {
    return this.departmentsService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all departments' })
  @ApiResponse({
    status: 200,
    description: 'Departments retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  findAll() {
    return this.departmentsService.findAll();
  }

  // GET /departments/:id/doctors
  @Get(':id/doctors')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get all doctors in a department' })
  @ApiParam({
    name: 'id',
    description: 'Department numeric ID',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Department doctors retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid department ID' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  findDoctorsByDepartment(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.findDoctorsByDepartment(id);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST)
  @ApiOperation({ summary: 'Get a department by ID' })
  @ApiParam({
    name: 'id',
    description: 'Department numeric ID',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Department retrieved successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid department ID' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update department information' })
  @ApiParam({
    name: 'id',
    description: 'Department numeric ID',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Department updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid department ID or input' })
  @ApiResponse({
    status: 403,
    description: 'Only ADMIN can update departments',
  })
  @ApiResponse({ status: 404, description: 'Department not found' })
  @ApiResponse({ status: 409, description: 'Department name already exists' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateDepartmentDto,
  ) {
    return this.departmentsService.update(id, data);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a department' })
  @ApiParam({
    name: 'id',
    description: 'Department numeric ID',
    example: 1,
  })
  @ApiResponse({ status: 200, description: 'Department deleted successfully' })
  @ApiResponse({ status: 400, description: 'Invalid department ID' })
  @ApiResponse({
    status: 403,
    description: 'Only ADMIN can delete departments',
  })
  @ApiResponse({ status: 404, description: 'Department not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.departmentsService.remove(id);
  }
}
