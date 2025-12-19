import { Migration } from '@mikro-orm/migrations';

export class Migration20251218143011 extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table "classroom" ("id" uuid not null default gen_random_uuid(), "class_number" int not null, "capacity" int not null, constraint "classroom_pkey" primary key ("id"));`,
    );

    this.addSql(
      `create table "student" ("id" uuid not null default gen_random_uuid(), "name" varchar(100) not null, "email" varchar(100) null, "created_at" timestamptz null default now(), "updated_at" timestamptz null default now(), "classroom_id" uuid not null, constraint "student_pkey" primary key ("id"));`,
    );

    this.addSql(
      `alter table "student" add constraint "student_classroom_id_foreign" foreign key ("classroom_id") references "classroom" ("id") on update cascade;`,
    );
  }
}
