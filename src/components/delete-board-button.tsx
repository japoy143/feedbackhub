//src/components/delete-board-button.tsx
"use client";

import { deleteBoard } from "@/app/actions/board";
import { SubmitButton } from "@/components/submit-button";

export function DeleteBoardButton({ boardId }: { boardId: string }) {
  return (
    <form
      action={deleteBoard}
      onSubmit={(event) => {
        // Ask before doing something that can't be undone.
        if (!confirm("Delete this board and all of its posts? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="boardId" value={boardId} />

      <SubmitButton variant="destructive" size="sm" pendingText="Deleting...">
        Delete board
      </SubmitButton>
    </form>
  );
}
