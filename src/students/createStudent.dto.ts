import { IsString, IsOptional, IsNotEmpty, IsUUID } from 'class-validator';

export class createStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  email: string;

  @IsUUID()
  classroom: string;
}
