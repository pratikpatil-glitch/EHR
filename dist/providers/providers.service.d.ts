import { PrismaService } from '../prisma.service.js';
import { CreateProviderDto } from './dto/create-provider.dto.js';
import { UpdateProviderDto } from './dto/update-provider.dto.js';
export declare class ProvidersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: CreateProviderDto): Promise<{
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        id: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        id: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<({
        appointments: {
            id: string;
            updatedAt: Date;
            appointmentDate: Date;
            reason: string | null;
            status: string;
            providerId: string;
            createdAt: Date;
        }[];
    } & {
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        id: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }) | null>;
    update(id: string, data: UpdateProviderDto): Promise<{
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        id: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        id: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }>;
    getAppointments(id: string): Promise<{
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    }[]>;
}
