import { PartialType } from '@nestjs/mapped-types';
import { CreateAppoitmentsDto } from './create-appoitments.dto.js';

export class UpdateAppoitmentsDto extends PartialType(CreateAppoitmentsDto) {}
