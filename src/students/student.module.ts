import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Student } from './student.entity';
import { ClassModule } from '../class/class.module';

@Module({
  imports: [MikroOrmModule.forFeature([Student]),ClassModule],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
