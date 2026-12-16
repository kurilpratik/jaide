import { drizzle } from "drizzle-orm/neon-http";

// Created on first use so `next build` doesn't need DATABASE_URL.
let client: ReturnType<typeof drizzle> | undefined;

export function getDb() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set. Run `neon env pull`.");
    client = drizzle(url);
  }
  return client;
}
