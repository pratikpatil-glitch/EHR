import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

import { CreateAppoitmentsDto } from './dto/create-appoitments.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appoitments.dto.js';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  // CREATE APPOINTMENT
  async create(data: CreateAppoitmentsDto) {
    const provider = await this.prisma.provider.findUnique({
      where: { id: data.providerId },
    });

    if (!provider) {
      throw new NotFoundException('provider not found');
    }

    return this.prisma.appointment.create({
      data: {
        appointmentDate: new Date(data.appointmentDate),
        reason: data.reason,
        providerId: data.providerId,
      },
      include: {
        provider: true,
      },
    });
  }

  // GET ALL APPOINTMENTS
  async findAll() {
    return this.prisma.appointment.findMany({
      include: {
        provider: true,
      },
    });
  }

  // GET SINGLE APPOINTMENTS
  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        provider: true,
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointement not found');
    }

    return appointment;
  }

  // UPDATE APPOIN
  async update(id: string, data: UpdateAppoitmentsDto) {
    await this.findOne(id);

    if (data.providerId) {
      const provider = await this.prisma.provider.findUnique({
        where: { id: data.providerId },
      });

      if (!provider) {
        throw new NotFoundException('Provider not found');
      }
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        ...data,
        ...(data.appointmentDate && {
          appointmentDate: new Date(data.appointmentDate),
        }),
      },
      include: {
        provider: true,
      },
    });
  }

  // DELETE APPO
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.appointment.delete({
      where: { id },
    });
  }
}
