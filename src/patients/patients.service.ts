import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

import { CreatePatientDto } from './dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';
import { FindPatientsQueryDto } from './dto/find-patients-query.dto.js';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  async create(data: CreatePatientDto) {
    const existingPatient = await this.prisma.patient.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingPatient) {
      throw new ConflictException('Email already exists');
    }

    // Step 2: Find the User account created during signup
    const user = await this.prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    // Stop if the User account does not exist
    if (!user) {
      throw new NotFoundException(
        'User account not found. Please signup first.',
      );
    }

    return this.prisma.patient.create({
      data: {
        ...data,
        // Connect Patient with the existing User account
        userId: user.id,
        DOB: new Date(data.DOB),
      },
    });
  }

  // GET ALL
  async findAll(query: FindPatientsQueryDto) {
    // Pagination
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const skip = (page - 1) * 10;

    const where = {
      ...(query.gender && { gender: query.gender }),

      ...(query.search && {
        OR: [
          {
            firstName: {
              contains: query.search,
              mode: 'insensitive' as const,
            },
          },
          {
            lastName: {
              contains: query.search,
              mode: 'insensitive' as const,
            },
          },
          {
            email: {
              contains: query.search,
              mode: 'insensitive' as const,
            },
          },
        ],
      }),
    };

    const [patients, total] = await Promise.all([
      this.prisma.patient.findMany({
        where,
        skip,
        take: limit,
      }),

      this.prisma.patient.count({
        where,
      }),
    ]);

    return {
      data: patients,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({ where: { id: id } });
    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async update(id: string, data: UpdatePatientDto) {
    await this.findOne(id);

    if (data.email) {
      const existing = await this.prisma.patient.findUnique({
        where: { email: data.email },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException('Email already exists');
      }
    }

    return this.prisma.patient.update({
      where: { id },
      data: {
        ...data,
        ...(data.DOB && { DOB: new Date(data.DOB) }),
      },
    });
  }

  // DELETE
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.patient.delete({
      where: { id },
    });
  }
}
