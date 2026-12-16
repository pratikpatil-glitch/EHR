var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
let PatientsService = class PatientsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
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
    async findAll() {
        return this.prisma.patient.findMany();
    }
    async findOne(id) {
        const patient = await this.prisma.patient.findUnique({ where: { id: id } });
        if (!patient) {
            throw new NotFoundException('Patient not found');
        }
        return patient;
    }
    async update(id, data) {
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.patient.delete({
            where: { id },
        });
    }
};
PatientsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], PatientsService);
export { PatientsService };
//# sourceMappingURL=patients.service.js.map