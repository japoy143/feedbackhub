//src/actions/boards.ts

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { boards } from "@/db/schema";

import { canCreateBoard, PLANS } from "@/lib/plans";
import { getFormValues, type FormState } from "@/lib/form-state";
import { makeUniqueSlug } from "@/lib/utils";
import { createBoardSchema } from "@/lib/validation";
import { countBoardsForOwner } from "@/server/boards";
import { requireUser } from "@/server/user";

export async function createBoard(_prev: FormState, formData: FormData): Promise<FormState> {
  // 1. Who is calling? (Server Actions are public endpoints: always check!)
  const user = await requireUser();

  // 2. Validate the input
  const values = getFormValues(formData, ["name", "description"]);

  const parsed = createBoardSchema.safeParse(values);

  if (!parsed.success) {
    return {
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  // 3. Enforce the plan limit ON THE SERVER
  // (The UI check is just for comfort)
  const boardCount = await countBoardsForOwner(user.id);

  if (!canCreateBoard(user.plan, boardCount)) {
    return {
      error: `The ${PLANS[user.plan].name} plan allows ${
        PLANS[user.plan].maxBoards
      } board(s). Upgrade to create more.`,
      values,
    };
  }

  // 4. Write to the database
  const [board] = await db
    .insert(boards)
    .values({
      ownerId: user.id,
      name: parsed.data.name,
      description: parsed.data.description,
      slug: makeUniqueSlug(parsed.data.name),
    })
    .returning({ id: boards.id });

  // 5. Refresh cached pages and send the user to the new board
  revalidatePath("/dashboard");

  redirect(`/dashboard/boards/${board.id}`);
}

export async function deleteBoard(formData: FormData) {
  const user = await requireUser();

  const boardId = z.uuid().parse(formData.get("boardId"));

  // The ownerId condition makes it impossible to delete someone else's board.
  await db.delete(boards).where(and(eq(boards.id, boardId), eq(boards.ownerId, user.id)));

  revalidatePath("/dashboard");

  redirect("/dashboard");
}
