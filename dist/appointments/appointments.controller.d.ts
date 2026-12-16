import { AppointmentsService } from './appointments.service.js';
import { CreateAppoitmentsDto } from './dto/create-appoitments.dto.js';
import { UpdateAppoitmentsDto } from './dto/update-appoitments.dto.js';
export declare class AppointmentsController {
    private appointmentService;
    constructor(appointmentService: AppointmentsService);
    create(data: CreateAppoitmentsDto): Promise<{
        provider: {
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            id: string;
            specialization: string;
            created: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    }>;
    findAll(): Promise<({
        provider: {
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            id: string;
            specialization: string;
            created: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    })[]>;
    findOne(id: string): Promise<{
        provider: {
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            id: string;
            specialization: string;
            created: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    }>;
    update(id: string, data: UpdateAppoitmentsDto): Promise<{
        provider: {
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            id: string;
            specialization: string;
            created: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        updatedAt: Date;
        appointmentDate: Date;
        reason: string | null;
        status: string;
        providerId: string;
        createdAt: Date;
    }>;
}
