import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { Options } from '@mikro-orm/core';
import { config } from './config/config';
import { Student } from './students/student.entity';
import { Classroom } from './class/class.entity';

const { db } = config;

const dataSource: Options<PostgreSqlDriver> = {
  dbName: db.dbName,
  user: db.dbUser,
  password: db.dbPassword,
  host: db.dbHost,
  port: db.dbPort,
  debug: true,
  driver: PostgreSqlDriver,
  entities: [Student, Classroom],
  driverOptions: {
    connection: {
      ssl: {
        rejectUnauthorized: false, 
      },
    },
  },
  migrations: {
    path: __dirname + '/db_bootstrap',
  },
};
export default dataSource;
