import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepo: Repository<Doctor>,
  ) {}

  findAll() {
    return this.doctorRepo.find();
  }

  create(data: Partial<Doctor>) {
    const doctor = this.doctorRepo.create(data);
    return this.doctorRepo.save(doctor);
  }
}
