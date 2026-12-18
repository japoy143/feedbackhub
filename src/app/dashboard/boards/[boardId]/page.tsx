//src/app/dashboard/boards/[boardId]/page.tsx
import { Suspense } from "react";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ExternalLink } from "lucide-react";
import { z } from "zod";

import { DeleteBoardButton } from "@/components/delete-board-button";
import { CardListSkeleton } from "@/components/skeletons";

import { buttonVariants } from "@/components/ui/button";
import { getOwnedBoard } from "@/server/board";
import { requireUser } from "@/server/user";

// Temporary version: Chapter 8 adds the list of posts with status controls.
export default function ManageBoardPage({ params }: PageProps<"/dashboard/boards/[boardId]">) {
  return (
    <Suspense fallback={<CardListSkeleton rows={4} />}>
      <ManageBoard params={params} />
    </Suspense>
  );
}

async function ManageBoard({ params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;

  // A malformed ID would make Postgres throw, so treat it as "not found".
  if (!z.uuid().safeParse(boardId).success) {
    notFound();
  }

  const user = await requireUser();

  const board = await getOwnedBoard(boardId, user.id);

  // Not yours (or doesn't exist) -> 404.
  if (!board) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{board.name}</h1>

          {board.description && <p className="text-zinc-600">{board.description}</p>}
        </div>

        <div className="flex gap-2">
          <Link
            href={`/b/${board.slug}`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
            })}
          >
            Public page
            <ExternalLink className="size-4" aria-hidden />
          </Link>

          <DeleteBoardButton boardId={board.id} />
        </div>
      </div>

      <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
        Posts will show up here after Chapter 8.
      </p>
    </div>
  );
}
