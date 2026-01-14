import { defineConfig } from "prisma/config";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL não foi carregada do .env");
}

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
