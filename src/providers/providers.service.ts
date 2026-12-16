import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateProviderDto } from './dto/create-provider.dto.js';
import { UpdateProviderDto } from './dto/update-provider.dto.js';

@Injectable()
export class ProvidersService {
  constructor(private prisma: PrismaService) {}

  //CREATE PROVIDER
  async create(data: CreateProviderDto) {
    return this.prisma.provider.create({
      data,
    });
  }

  // GET ALL PROVIDERS
  async findAll() {
    return this.prisma.provider.findMany();
  }

  // GET SINGLE PROVIDER WITH APPOINTMENTS
  async findOne(id: string) {
    const provider = this.prisma.provider.findUnique({
      where: { id },
      include: {
        appointments: true,
      },
    });

    if (!provider) {
      throw new NotFoundException('Provider Not found');
    }

    return provider;
  }

  // UPDATE PROVIDER
  async update(id: string, data: UpdateProviderDto) {
    await this.findOne(id);

    return this.prisma.provider.update({
      where: { id },
      data,
    });
  }

  // DELETE PROVIDER
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.provider.delete({ where: { id } });
  }

  // GET PROVIDER APPOINTMENTS
  async getAppointments(id: string) {
    await this.findOne(id);

    return this.prisma.appointment.findMany({ where: { providerId: id } });
  }
}
