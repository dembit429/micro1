import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Classroom } from './class.entity';
import { ClassRoomService } from './classroom.service';
import { ClassRoomController } from './classroom.controller';

@Module({
  imports: [MikroOrmModule.forFeature([Classroom])],
  controllers: [ClassRoomController],
  providers: [ClassRoomService],
  exports: [ClassRoomService],
})
export class ClassModule {}
