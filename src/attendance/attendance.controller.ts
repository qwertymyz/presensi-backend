import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  create(@Body() dto: CreateAttendanceDto) {
    return this.attendanceService.create(dto);
  }

  @Get('history/:userId')
  history(@Param('userId') userId: number) {
    return this.attendanceService.history(userId);
  }

  @Get('summary/:userId')
  summary(
    @Param('userId') userId: number,
    @Query('month') month: number,
    @Query('year') year: number,
  ) {
    return this.attendanceService.summary(userId, month, year);
  }
}
