//src/components/post-status-form.tsx

"use client";

import { updatePostStatus } from "@/app/actions/posts";
import { POST_STATUSES, STATUS_LABELS, type PostStatus } from "@/lib/validation";

/** A dropdown that saves as soon as the owner picks a new status. */
export function PostStatusForm({ postId, status }: { postId: string; status: PostStatus }) {
  return (
    <form action={updatePostStatus}>
      <input type="hidden" name="postId" value={postId} />
      <label className="sr-only" htmlFor={`status-${postId}`}>
        Status
      </label>
      <select
        id={`status-${postId}`}
        name="status"
        defaultValue={status}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className="h-8 rounded-md border border-zinc-300 bg-white px-2 text-sm"
      >
        {POST_STATUSES.map((value) => (
          <option key={value} value={value}>
            {STATUS_LABELS[value]}
          </option>
        ))}
      </select>
    </form>
  );
}
