import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const mediaItemsTable = pgTable("media_items", {
  id: serial("id").primaryKey(),
  title: text("title"),
  caption: text("caption"),
  objectPath: text("object_path").notNull(),
  fileType: text("file_type").notNull().default("image"),
  category: text("category").notNull().default("gallery"),
  projectId: text("project_id"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMediaItemSchema = createInsertSchema(mediaItemsTable).omit({
  id: true,
  createdAt: true,
});

export type MediaItem = typeof mediaItemsTable.$inferSelect;
export type InsertMediaItem = z.infer<typeof insertMediaItemSchema>;
