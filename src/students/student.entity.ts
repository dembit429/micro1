import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { Classroom } from '../class/class.entity';

@Entity()
export class Student {
  @PrimaryKey({
    type: 'uuid',
    defaultRaw: 'gen_random_uuid()',
  })
  id!: string;

  @Property({ type: 'varchar', length: 100 })
  name!: string;

  @Property({ type: 'varchar', length: 100, nullable: true })
  email?: string;

  @Property({ defaultRaw: 'now()', nullable: true })
  createdAt?: Date;

  @Property({ onUpdate: () => new Date(), defaultRaw: 'now()', nullable: true })
  updatedAt?: Date;

  @ManyToOne(() => Classroom, { nullable: false })
  classroom: Classroom;
}
