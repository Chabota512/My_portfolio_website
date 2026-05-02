import { pgTable, text, jsonb, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const portfolioContentTable = pgTable("portfolio_content", {
  id: serial("id").primaryKey(),
  section: text("section").notNull().unique(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertPortfolioContentSchema = createInsertSchema(portfolioContentTable).omit({ id: true, updatedAt: true });
export type InsertPortfolioContent = z.infer<typeof insertPortfolioContentSchema>;
export type PortfolioContent = typeof portfolioContentTable.$inferSelect;
