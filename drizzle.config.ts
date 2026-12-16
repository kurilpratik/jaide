import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// drizzle-kit doesn't read .env.local itself. Variables already set take precedence.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  // Migrations need the direct connection, not the pooled one.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED! },
});
