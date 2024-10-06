import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const events = sqliteTable("events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  startTime: text("start_time"),
  finishTime: text("finish_time"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});
