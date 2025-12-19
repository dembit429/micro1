import { EntityRepository } from '@mikro-orm/postgresql';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/core';
import { Classroom } from './class.entity';

@Injectable()
export class ClassRoomService {
  constructor(
    @InjectRepository(Classroom)
    private readonly classroomRepository: EntityRepository<Classroom>,
    private readonly entityManager: EntityManager,
  ) {}

  async getClassrooms(): Promise<Classroom[]> {
    return this.classroomRepository.findAll();
  }

  async getClassRoomById(id: string): Promise<Classroom> {
    const classroom = await this.classroomRepository.findOne(
      {
        id,
      }
    );

    if (!classroom) {
      throw new NotFoundException('Error retriving classroom');
    }
    return classroom;
  }
}
