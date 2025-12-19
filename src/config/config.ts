import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  db: {
    dbPort: parseInt(process.env.DB_PORT || '5432', 10),
    dbHost: process.env.DB_HOST || 'localhost',
    dbUser: process.env.DB_USER || 'admin',
    dbPassword: process.env.DB_PASSWORD || '12346',
    dbName: process.env.DB_NAME || 'postgres',
    databaseSync: process.env.DATABASE_SYNC === 'true',
  },
};
