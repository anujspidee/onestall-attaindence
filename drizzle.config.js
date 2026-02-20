import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './utils/schema.js',
  dialect: 'mysql2',
  dbCredentials: {
      host: "host",
  user: "user",
  database: "database",
    password: "password",
    port: '3360'
  },
});
