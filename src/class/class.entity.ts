import {
  Collection,
  Entity,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import { Student } from '../students/student.entity';

@Entity()
export class Classroom {
  @PrimaryKey({
    type: 'uuid',
    defaultRaw: 'gen_random_uuid()',
  })
  id: string;

  @Property({
    type: 'int',
  })
  classNumber: number;

  @Property({
    type: 'int',
  })
  capacity: number;

  @OneToMany(() => Student, (student) => student.classroom)
  students = new Collection<Student>(this);
}
