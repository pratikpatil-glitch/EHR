import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma.service.js';
import { CreateDoctorAccountDto } from './dto/create-doctor-account.dto.js';
import { UserRole } from '../common/enums/user-role.enum.js';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async createDoctor(data: CreateDoctorAccountDto) {
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      specialization,
      departmentId,
    } = data;

    // Check whether email already exists in User table
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User email already exists');
    }

    // Check whether email already exists in Doctor table
    const existingDoctor = await this.prisma.doctor.findUnique({
      where: { email },
    });

    if (existingDoctor) {
      throw new ConflictException('Doctor email already exists');
    }

    // Check department
    const department = await this.prisma.department.findUnique({
      where: { id: departmentId },
    });

    if (!department) {
      throw new BadRequestException('Department does not exist');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create User and Doctor together
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          firstName,
          lastName,
          email,
          passwordHash,
          role: UserRole.DOCTOR,
        },
      });

      const doctor = await tx.doctor.create({
        data: {
          firstName,
          lastName,
          email,
          phone,
          specialization,
          departmentId,
          userId: user.id,
        },
        include: {
          department: true,
        },
      });

      return {
        message: 'Doctor account created successfully',
        doctor,
      };
    });
  }
}
