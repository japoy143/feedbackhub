//src/server/post.ts

import "server-only";

import { and, count, desc, eq, sql } from "drizzle-orm";

import { db } from "@/db";

import { boards, posts, users, votes } from "@/db/schema";

/**
 * Posts on a board, most-voted first.
 *
 * `viewerId` is the signed-in user's id (or null) so we can tell
 * the UI which posts they already voted for.
 *
 * Roughly the SQL this builds:
 *
 * SELECT posts.*, users.name, COUNT(votes.user_id) AS vote_count,
 *        COALESCE(BOOL_OR(votes.user_id = $viewer), false) AS has_voted
 * FROM posts
 * JOIN users ON users.id = posts.author_id
 * LEFT JOIN votes ON votes.post_id = posts.id
 * WHERE posts.board_id = $board
 * GROUP BY posts.id, users.name
 * ORDER BY vote_count DESC, posts.created_at DESC;
 */
export async function getPostsForBoard(boardId: string, viewerId: string | null) {
  const voteCount = count(votes.userId);

  return db
    .select({
      id: posts.id,
      title: posts.title,
      status: posts.status,
      createdAt: posts.createdAt,
      authorName: users.name,
      voteCount,
      hasVoted: sql<boolean>`
        coalesce(bool_or(${votes.userId} = ${viewerId}), false)
      `,
    })
    .from(posts)
    .innerJoin(users, eq(users.id, posts.authorId))
    .leftJoin(votes, eq(votes.postId, posts.id))
    .where(eq(posts.boardId, boardId))
    .groupBy(posts.id, users.name)
    .orderBy(desc(voteCount), desc(posts.createdAt));
}

/**
 * Finds a post only if it lives on a board owned by `ownerId`.
 *
 * Used before letting someone change a post's status or delete it.
 */
export async function getPostForOwner(postId: string, ownerId: string) {
  const [row] = await db
    .select({
      id: posts.id,
      boardId: posts.boardId,
      slug: boards.slug,
    })
    .from(posts)
    .innerJoin(boards, eq(boards.id, posts.boardId))
    .where(and(eq(posts.id, postId), eq(boards.ownerId, ownerId)))
    .limit(1);

  return row ?? null;
}

export type BoardPost = Awaited<ReturnType<typeof getPostsForBoard>>[number];
