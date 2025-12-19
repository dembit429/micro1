import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import dataSource from './mikro-orm.config';
import { StudentModule } from './students/student.module';
import { ClassModule } from './class/class.module';

@Module({
  imports: [MikroOrmModule.forRoot(dataSource), StudentModule, ClassModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
