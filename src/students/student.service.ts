import { EntityRepository } from '@mikro-orm/postgresql';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Student } from './student.entity';
import { InjectRepository } from '@mikro-orm/nestjs';
import { createStudentDto } from './createStudent.dto';
import { EntityManager } from '@mikro-orm/core';
import { ClassRoomService } from 'src/class/classroom.service';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';
import 'dotenv/config';

@Injectable()
export class StudentService {
  private readonly sqsClient = new SQSClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "",     
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "", 
    },
  });

  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: EntityRepository<Student>,
    private readonly classRoomService: ClassRoomService,
    private readonly entityManager: EntityManager,
  ) {}


  async createStudent(studentDto: createStudentDto): Promise<Student> {
    const classRoom = await this.classRoomService.getClassRoomById(studentDto.classroom);
    
    if (!classRoom) {
      throw new NotFoundException("Classroom doesn't exist");
    }

    const createdSt = this.studentRepository.create({
      ...studentDto,
      classroom: classRoom 
    });


    await this.entityManager.flush();


    try {
      const command = new SendMessageCommand({
        QueueUrl: process.env.AWS_SQS_QUEUE_URL ?? "",
        MessageBody: JSON.stringify({ 
          studentId: createdSt.id, 
          email: createdSt.email,
          name: createdSt.name
        }),
      });

      await this.sqsClient.send(command);
      console.log(`[SQS] Message sent for student ${createdSt.id}`);
    } catch (error) {
      console.error('Failed to send SQS message', error);
    }

    return createdSt;
  }
}