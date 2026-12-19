//src/actions/posts.ts

"use server";

import { revalidatePath } from "next/cache";

import { and, eq } from "drizzle-orm";

import { z } from "zod";

import { db } from "@/db";
import { boards, posts, votes } from "@/db/schema";

import { getFormValues, type FormState } from "@/lib/form-state";
import { getPostForOwner } from "@/server/posts";
import { createPostSchema, updatePostStatusSchema } from "@/lib/validation";
import { requireUser } from "@/server/user";

export async function createPost(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();

  const values = getFormValues(formData, ["boardId", "title", "body"]);

  const parsed = createPostSchema.safeParse(values);

  if (!parsed.success) {
    return {
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const [board] = await db
    .select({
      id: boards.id,
      slug: boards.slug,
    })
    .from(boards)
    .where(eq(boards.id, parsed.data.boardId))
    .limit(1);

  if (!board) {
    return { error: "This board no longer exists." };
  }

  await db.insert(posts).values({
    boardId: board.id,
    authorId: user.id,
    title: parsed.data.title,
    body: parsed.data.body,
  });

  revalidatePath(`/b/${board.slug}`);

  return { success: true };
}

/**
 * Click once to vote, click again to remove your vote.
 */
export async function toggleVote(postId: string, boardSlug: string) {
  const user = await requireUser();

  const id = z.uuid().parse(postId);

  // Try to remove an existing vote first...
  const removed = await db
    .delete(votes)
    .where(and(eq(votes.postId, id), eq(votes.userId, user.id)))
    .returning();

  // ...if there was none, add one. The composite primary key on
  // (postId, userId) guarantees a user can never have two votes
  // on the same post.
  if (removed.length === 0) {
    await db
      .insert(votes)
      .values({
        postId: id,
        userId: user.id,
      })
      .onConflictDoNothing();
  }

  revalidatePath(`/b/${boardSlug}`);
}

export async function updatePostStatus(formData: FormData) {
  const user = await requireUser();

  const { postId, status } = updatePostStatusSchema.parse({
    postId: formData.get("postId"),
    status: formData.get("status"),
  });

  // Only the owner of the board may change a post's status.
  const post = await getPostForOwner(postId, user.id);

  if (!post) {
    throw new Error("Post not found");
  }

  await db.update(posts).set({ status }).where(eq(posts.id, post.id));

  revalidatePath(`/dashboard/boards/${post.boardId}`);
  revalidatePath(`/b/${post.slug}`);
}

export async function deletePost(formData: FormData) {
  const user = await requireUser();

  const postId = z.uuid().parse(formData.get("postId"));

  const post = await getPostForOwner(postId, user.id);

  if (!post) {
    throw new Error("Post not found");
  }

  await db.delete(posts).where(eq(posts.id, post.id));

  revalidatePath(`/dashboard/boards/${post.boardId}`);
  revalidatePath(`/b/${post.slug}`);
}
