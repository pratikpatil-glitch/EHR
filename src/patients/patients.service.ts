import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

import { CreatePatientDto } from './dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';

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

    return this.prisma.patient.create({
      data: {
        ...data,
        DOB: new Date(data.DOB),
      },
    });
  }

  // GET ALL
  async findAll() {
    return this.prisma.patient.findMany();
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
