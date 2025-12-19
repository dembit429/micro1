import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { StudentService } from './student.service';
import { Student } from './student.entity';
import { createStudentDto } from './createStudent.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  createStudent(@Body() student: createStudentDto): Promise<Student> {
    return this.studentService.createStudent(student);
  }
}
