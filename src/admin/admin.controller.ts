import { Body, Controller, Post, UseGuards } from '@nestjs/common';

import { AdminService } from './admin.service.js';
import { CreateDoctorAccountDto } from './dto/create-doctor-account.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('doctors')
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create a new doctor account',
    description:
      'Allows an ADMIN to create a doctor account with login credentials and doctor profile.',
  })
  @ApiResponse({
    status: 201,
    description: 'Doctor account created successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only ADMIN can create doctor accounts',
  })
  @ApiResponse({
    status: 409,
    description: 'Email already exists',
  })
  createDoctor(@Body() data: CreateDoctorAccountDto) {
    return this.adminService.createDoctor(data);
  }
}
