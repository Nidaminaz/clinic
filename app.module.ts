import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

// Import your feature modules at the top
import { QueueModule } from './queue/queue.module';
import { DoctorModule } from './doctor/doctor.module'; 
// You can import more like PatientModule, AppointmentModule etc.

@Module({
  imports: [
    // Load .env config and make ConfigService globally injectable
    ConfigModule.forRoot({ isGlobal: true }),

    // Setup TypeORM asynchronously with ConfigService
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule], // import ConfigModule here
      inject: [ConfigService], // inject ConfigService
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASS'),
        database: configService.get<string>('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'], // entity path
        synchronize: false, // true in dev ONLY
      }),
    }),

    // ✅ Now register app feature modules here
    QueueModule,
    DoctorModule,
  ],
})
export class AppModule {}
