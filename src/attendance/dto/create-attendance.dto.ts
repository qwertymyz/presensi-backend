import { IsString, IsNotEmpty } from 'class-validator';

export class CreateAttendanceDto {
  @IsNotEmpty()
  userId: number;

  @IsString()
  type: string;
}
