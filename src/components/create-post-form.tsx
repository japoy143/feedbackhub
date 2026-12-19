"use client";

import { useActionState } from "react";

import type { FormState } from "@/lib/form-state";

import { SubmitButton } from "@/components/submit-button";

import { FieldError, Input, Label, Textarea } from "@/components/ui/form-controls";
import { createPost } from "@/app/actions/posts";

const initialState: FormState = {};

export function CreatePostForm({ boardId }: { boardId: string }) {
  const [state, formAction] = useActionState(createPost, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {/* Hidden inputs send extra data the user doesn't type */}
      <input type="hidden" name="boardId" value={boardId} />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Your idea</Label>

        <Input
          id="title"
          name="title"
          defaultValue={state.values?.title}
          placeholder="Short, clear title"
          required
        />
      </div>

      <FieldError errors={state.fieldErrors?.title} />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="body">Details (optional)</Label>

        <Textarea
          id="body"
          name="body"
          defaultValue={state.values?.body}
          placeholder="Why would this help you?"
        />
      </div>

      <FieldError errors={state.fieldErrors?.body} />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      {state.success && <p className="text-sm text-green-700">Thanks! Your idea was posted.</p>}

      <SubmitButton pendingText="Posting...">Submit idea</SubmitButton>
    </form>
  );
}
