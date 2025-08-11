import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './patient.entity';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient)
    private readonly repo: Repository<Patient>,
  ) {}

  // Get all patients
  findAll() {
    return this.repo.find();
  }

  // Get single patient by ID
  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  // Create a new patient
  create(data: Partial<Patient>) {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  // Update an existing patient
  async update(id: number, data: Partial<Patient>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  // Delete a patient by ID
  async remove(id: number) {
    await this.repo.delete(id);
    return true;
  }
}
