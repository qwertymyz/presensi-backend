import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // <---- BARIS PENTING BANGET!!!
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // <---- ini biar bisa diakses modul lain kayak Auth & Attendance
})
export class UsersModule {}
