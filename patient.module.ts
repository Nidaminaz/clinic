import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './patient.entity';
import { PatientService } from './patient.service';
import { PatientController } from './patient.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Patient])], // gives repository<Patient>
  controllers: [PatientController],               // connects controller
  providers: [PatientService],                     // connects service
})
export class PatientModule {}
