import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const wishes = sqliteTable("wishes", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	message: text("message").notNull(),
	person: text("person").notNull(),
	createdAt: integer("created_at").notNull(),
	likes: integer("likes").default(0),
});