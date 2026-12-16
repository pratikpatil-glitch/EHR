var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
let AppointmentsService = class AppointmentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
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
    async findAll() {
        return this.prisma.appointment.findMany({
            include: {
                provider: true,
            },
        });
    }
    async findOne(id) {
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
    async update(id, data) {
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.appointment.delete({
            where: { id },
        });
    }
};
AppointmentsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AppointmentsService);
export { AppointmentsService };
//# sourceMappingURL=appointments.service.js.map