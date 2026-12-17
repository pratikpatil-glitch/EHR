import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create Department
  async create(createDepartmentDto: CreateDepartmentDto) {
    const { name, description } = createDepartmentDto;

    // Check whether department name already exists
    const existingDepartment = await this.prisma.department.findUnique({
      where: { name },
    });

    if (existingDepartment) {
      throw new ConflictException('Department name already exists');
    }

    return this.prisma.department.create({
      data: {
        name,
        description,
      },
    });
  }

  // Get All Departments
  async findAll() {
    return this.prisma.department.findMany({
      include: {
        _count: {
          select: {
            doctors: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // 3. Get Department By ID
  async findOne(id: number) {
    const department = await this.prisma.department.findUnique({
      where: { id },
      include: {
        doctors: true,
      },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    return department;
  }

  // Update Department
  async update(id: number, updateDepartmentDto: UpdateDepartmentDto) {
    const department = await this.prisma.department.findUnique({
      where: { id },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const { name } = updateDepartmentDto;

    // Check duplicate department name
    if (name && name !== department.name) {
      const existingDepartment = await this.prisma.department.findUnique({
        where: { name },
      });

      if (existingDepartment) {
        throw new ConflictException('Department name already exists');
      }
    }

    return this.prisma.department.update({
      where: { id },
      data: updateDepartmentDto,
    });
  }

  // Delete Department
  async remove(id: number) {
    const department = await this.prisma.department.findUnique({
      where: { id },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    // Check whether doctors are assigned to this department
    const doctorCount = await this.prisma.doctor.count({
      where: { departmentId: id },
    });

    if (doctorCount > 0) {
      throw new ConflictException(
        'Cannot delete department because doctors are assigned to it',
      );
    }

    await this.prisma.department.delete({
      where: { id },
    });

    return {
      message: 'Department deleted successfully',
    };
  }

  // Get Doctors By Department
  async findDoctorsByDepartment(id: number) {
    const department = await this.prisma.department.findUnique({
      where: { id },
      include: {
        doctors: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    return department.doctors;
  }
}
