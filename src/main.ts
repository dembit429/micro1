import { MikroORM } from '@mikro-orm/core';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Отримуємо ORM
  const orm = app.get(MikroORM);
  

  const migrator = orm.getMigrator();
  await migrator.up(); 

  await app.listen(3000);
}
bootstrap();