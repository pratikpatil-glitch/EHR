import { PatientsService } from './patients.service.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';
export declare class PatientsController {
    private patientsService;
    constructor(patientsService: PatientsService);
    create(data: CreatePatientDto): Promise<{
        firstName: string;
        lastName: string;
        DOB: Date;
        gender: import("../generated/prisma/enums.js").Gender;
        phone: string;
        email: string;
        id: string;
    }>;
    findAll(): Promise<{
        firstName: string;
        lastName: string;
        DOB: Date;
        gender: import("../generated/prisma/enums.js").Gender;
        phone: string;
        email: string;
        id: string;
    }[]>;
    findOne(id: string): Promise<{
        firstName: string;
        lastName: string;
        DOB: Date;
        gender: import("../generated/prisma/enums.js").Gender;
        phone: string;
        email: string;
        id: string;
    }>;
    update(id: string, data: UpdatePatientDto): Promise<{
        firstName: string;
        lastName: string;
        DOB: Date;
        gender: import("../generated/prisma/enums.js").Gender;
        phone: string;
        email: string;
        id: string;
    }>;
    remove(id: string): Promise<{
        firstName: string;
        lastName: string;
        DOB: Date;
        gender: import("../generated/prisma/enums.js").Gender;
        phone: string;
        email: string;
        id: string;
    }>;
}
