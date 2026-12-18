//src/lib/validation.ts

import { z } from "zod";

/**
 * Post statuses, in the order they appear on a roadmap.
 */
export const POST_STATUSES = ["open", "planned", "in_progress", "done"] as const;

export type PostStatus = (typeof POST_STATUSES)[number];

export const STATUS_LABELS: Record<PostStatus, string> = {
  open: "Open",
  planned: "Planned",
  in_progress: "In progress",
  done: "Done",
};

// "" from an empty <textarea> becomes null,
// so we store NULL instead of "".
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer`)
    .transform((value) => (value === "" ? null : value))
    .nullable();

export const createBoardSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Board name must be at least 3 characters")
    .max(60, "Board name must be 60 characters or fewer"),

  description: optionalText(280),
});

export const createPostSchema = z.object({
  boardId: z.uuid("Invalid board"),

  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be 120 characters or fewer"),

  body: optionalText(2000),
});

export const updatePostStatusSchema = z.object({
  postId: z.uuid(),
  status: z.enum(POST_STATUSES),
});

export type CreateBoardInput = z.infer<typeof createBoardSchema>;

export type CreatePostInput = z.infer<typeof createPostSchema>;
