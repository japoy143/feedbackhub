//src/server/boards.ts

import "server-only";

import { and, count, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { boards, posts } from "@/db/schema";

/**
 * All boards owned by a user, newest first,
 * with how many posts each has.
 */
export async function getBoardsForOwner(ownerId: string) {
  return db
    .select({
      id: boards.id,
      name: boards.name,
      slug: boards.slug,
      description: boards.description,
      createdAt: boards.createdAt,
      postCount: count(posts.id),
    })
    .from(boards)
    .leftJoin(posts, eq(posts.boardId, boards.id))
    .where(eq(boards.ownerId, ownerId))
    .groupBy(boards.id)
    .orderBy(desc(boards.createdAt));
}

export async function countBoardsForOwner(ownerId: string) {
  const [row] = await db.select({ value: count() }).from(boards).where(eq(boards.ownerId, ownerId));

  return row?.value ?? 0;
}

/**
 * Public lookup used by /b/[slug].
 */
export async function getBoardBySlug(slug: string) {
  const [board] = await db.select().from(boards).where(eq(boards.slug, slug)).limit(1);

  return board ?? null;
}

/**
 * Returns the board ONLY if `ownerId` owns it.
 *
 * Always check ownership on the server:
 * never trust an id from the browser.
 */
export async function getOwnedBoard(boardId: string, ownerId: string) {
  const [board] = await db
    .select()
    .from(boards)
    .where(and(eq(boards.id, boardId), eq(boards.ownerId, ownerId)))
    .limit(1);

  return board ?? null;
}
