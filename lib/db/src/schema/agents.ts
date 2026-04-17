import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const agentsTable = pgTable("agents", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  websiteUrl: text("website_url").notNull(),
  companyName: text("company_name").notNull(),
  industry: text("industry").notNull(),
  status: text("status").notNull().default("draft"),
  tone: text("tone").notNull().default("professional"),
  responseLength: text("response_length").notNull().default("balanced"),
  escalationThreshold: text("escalation_threshold").notNull().default("medium"),
  capabilities: text("capabilities").array().notNull().default([]),
  escalationRules: text("escalation_rules").array().notNull().default([]),
  supportTopics: text("support_topics").array().notNull().default([]),
  companySummary: text("company_summary"),
  keyOfferings: text("key_offerings").array().notNull().default([]),
  conversationsCount: integer("conversations_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertAgentSchema = createInsertSchema(agentsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  conversationsCount: true,
});

export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agentsTable.$inferSelect;
