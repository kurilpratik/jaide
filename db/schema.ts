import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  email: text().notNull(),
  service: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
