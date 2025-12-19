import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ClassRoomService } from './classroom.service';
import { Classroom } from './class.entity';

@Controller('classroom')
export class ClassRoomController {
  constructor(private readonly classRoomService: ClassRoomService) {}

  @Get()
  getStudents(): Promise<Classroom[]> {
    return this.classRoomService.getClassrooms();
  }

  @Get(':id')
  getStudentsById(@Param('id') id: string): Promise<Classroom> {
    return this.classRoomService.getClassRoomById(id);
  }
}
