//src/db/schema.ts

import {
  index,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

// ---------- Enums (a fixed list of allowed values, enforced by Postgres) ----------

export const planEnum = pgEnum("plan", ["free", "pro"]);

export const postStatusEnum = pgEnum("post_status", ["open", "planned", "in_progress", "done"]);

// ---------- Reusable column helpers ----------

const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

// ---------- users: one row per person who signed in with Clerk ----------

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),

  clerkId: text("clerk_id").notNull().unique(),

  email: text("email").notNull(),

  name: text("name"),

  plan: planEnum("plan").notNull().default("free"),

  createdAt,

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

// ---------- boards: a feedback board owned by one user ----------

export const boards = pgTable(
  "boards",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    ownerId: uuid("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 60 }).notNull(),

    slug: varchar("slug", { length: 80 }).notNull().unique(),

    description: text("description"),

    createdAt,
  },
  (table) => [index("boards_owner_id_idx").on(table.ownerId)],
);

// ---------- posts: a feature request / idea on a board ----------

export const posts = pgTable(
  "posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    boardId: uuid("board_id")
      .notNull()
      .references(() => boards.id, { onDelete: "cascade" }),

    authorId: uuid("author_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    title: varchar("title", { length: 120 }).notNull(),

    body: text("body"),

    status: postStatusEnum("status").notNull().default("open"),

    createdAt,
  },
  (table) => [index("posts_board_id_idx").on(table.boardId)],
);

// ---------- votes: one row per (post, user). The composite key blocks double votes ----------

export const votes = pgTable(
  "votes",
  {
    postId: uuid("post_id")
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),

    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    createdAt,
  },
  (table) => [primaryKey({ columns: [table.postId, table.userId] })],
);

// ---------- TypeScript types inferred from the tables ----------

export type User = typeof users.$inferSelect;

export type Board = typeof boards.$inferSelect;

export type Post = typeof posts.$inferSelect;
