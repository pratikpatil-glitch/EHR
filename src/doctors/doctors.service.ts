import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { FindDoctorsQueryDto } from './dto/find-doctors-query.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';


@Injectable()
export class DoctorsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create Doctor
  async create(data: CreateDoctorDto) {
    const { firstName, lastName, email, phone, specialization, departmentId } =
      data;

    const existingDoctor = await this.prisma.doctor.findUnique({
      where: {
        email,
      },
    });

    if (existingDoctor) {
      throw new ConflictException('Doctor  email already exists');
    }

    const department = await this.prisma.department.findUnique({
      where: { id: departmentId },
    });

    if (!department) {
      throw new BadRequestException('Department does not exist');
    }

    return this.prisma.doctor.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        specialization,
        departmentId,
      },
      include: {
        department: true,
      },
    });
  }

  // Get All doctors with serach and Filter
  async findAll(query: FindDoctorsQueryDto) {
    const { search, specialization } = query;

    const where = {
      ...(search
        ? { OR: [{firstName: {contains: search, mode: 'insensitive' as const}}, {lastName: {contains: search, mode: 'insensitive' as const}}, {email: {contains: search, mode: 'insensitive' as const}}], }
        : {}),

      ...(specialization
        ? {specialization: {contains: specialization, mode: 'insensitive' as const}}
        : {})
    };

    return this.prisma.doctor.findMany({
        where, 
        include: {
            department: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
  }

  // Get Doctor by UUID
  async findOne(doctorId: string) {
    const doctor = await this.prisma.doctor.findUnique({ where: {doctorId}, include: {department: true, appointments: true}})

    if (!doctor) {
        throw new NotFoundException("Doctor not found");
    }

    return  doctor;
  }

  // update doctor
  async update(doctorId: string, data: UpdateDoctorDto) {
    const doctor = await this.prisma.doctor.findUnique({where: {doctorId}})

    if (!doctor) {throw new NotFoundException("Doctor not found");}

    const {email, departmentId} = data;

    // check duplicate email
    if(email && email !== doctor.email) {
        const existingDoctor = await this.prisma.doctor.findUnique({where: {email}})
        if (existingDoctor) { throw new ConflictException('Doctor email alreay exist'); }
    }

    // check department if departmentId is being updated
    if (departmentId !== undefined) {
        const department = await this.prisma.department.findUnique({
            where: {id: departmentId}
        })

        if (!department) {throw new BadRequestException('Department does not exist')}
    }

    return this.prisma.doctor.update({
        where: {doctorId},
        data: data,
        include: {department: true}
    })

 } 

 // Delete
 async remove(doctorId: string) {
    const doctor = await this.prisma.doctor.findUnique({
        where: {doctorId}
    })

    if (!doctor) {
        throw new NotFoundException("Doctor not exist");
    }

    const appointment = await this.prisma.appointment.count({
        where: {doctorId},
    })

    if(appointment > 0) {
        throw new ConflictException("Cannot delete doctor because appointments are assigned to this doctor")
    }

    await this.prisma.doctor.delete({where: {doctorId}})

    return {message: "dooctor deleted successfully"}
 }

}
