import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AttendanceModule } from './attendance/attendance.module';
import { User } from './users/user.entity';
import { Attendance } from './attendance/attendance.entity';
import * as path from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: path.join(__dirname, '..', 'data', 'presensi.db'),
      entities: [User, Attendance],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    AttendanceModule,
  ],
})
export class AppModule {}
