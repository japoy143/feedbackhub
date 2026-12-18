//src/components/create-board-form.tsx

"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/form-controls";
import type { FormState } from "@/lib/form-state";
import { createBoard } from "@/app/actions/board";

const initialState: FormState = {};

export function CreateBoardForm() {
  // state = whatever the server action returned last time (errors, etc.)
  const [state, formAction] = useActionState(createBoard, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Board name</Label>

        <Input
          id="name"
          name="name"
          defaultValue={state.values?.name}
          placeholder="e.g. Mobile App Ideas"
          required
        />
      </div>

      <FieldError errors={state.fieldErrors?.name} />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Description (optional)</Label>

        <Textarea
          id="description"
          name="description"
          defaultValue={state.values?.description}
          placeholder="What kind of feedback do you want?"
        />
      </div>

      <FieldError errors={state.fieldErrors?.description} />

      {state.error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <SubmitButton pendingText="Creating...">Create board</SubmitButton>
    </form>
  );
}
