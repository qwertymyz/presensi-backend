import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Attendance } from './attendance.entity';
import { UsersService } from '../users/users.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import dayjs from 'dayjs';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private repo: Repository<Attendance>,
    private usersService: UsersService,
  ) {}

  async create(dto: CreateAttendanceDto) {
    const user = await this.usersService.findOne(dto.userId);
    if (!user) throw new NotFoundException('User not found');
    const attendance = this.repo.create({ user, type: dto.type });
    return await this.repo.save(attendance);
  }

  async history(userId: number) {
    return await this.repo.find({
      where: { user: { id: userId } },
      order: { timestamp: 'DESC' },
      relations: ['user'],
    });
  }

  async summary(userId: number, month: number, year: number) {
    const start = dayjs(`${year}-${String(month).padStart(2, '0')}-01`).startOf('month').toDate();
    const end = dayjs(start).endOf('month').toDate();

    const records = await this.repo.find({
      where: { user: { id: userId }, timestamp: Between(start, end) },
      relations: ['user'],
    });

    return {
      userId,
      totalRecords: records.length,
    };
  }
}
