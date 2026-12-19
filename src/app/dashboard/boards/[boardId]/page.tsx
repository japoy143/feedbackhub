//src/app/dashboard/boards/[boardId]/page.tsx

import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Trash2 } from "lucide-react";
import { z } from "zod";
import { DeleteBoardButton } from "@/components/delete-board-button";
import { PostStatusForm } from "@/components/post-status-form";
import { CardListSkeleton } from "@/components/skeletons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getPostsForBoard } from "@/server/posts";
import { deletePost } from "@/app/actions/posts";
import { getOwnedBoard } from "@/server/boards";
import { requireUser } from "@/server/user";

export default function ManageBoardPage({ params }: PageProps<"/dashboard/boards/[boardId]">) {
  return (
    <Suspense fallback={<CardListSkeleton rows={4} />}>
      <ManageBoard params={params} />
    </Suspense>
  );
}

async function ManageBoard({ params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;

  // A malformed id would make Postgres throw, so treat it as "not found"
  if (!z.uuid().safeParse(boardId).success) notFound();

  const user = await requireUser();
  const board = await getOwnedBoard(boardId, user.id);
  if (!board) notFound(); // not yours (or doesn't exist) -> 404

  const posts = await getPostsForBoard(board.id, user.id);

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
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Public page <ExternalLink className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <DeleteBoardButton boardId={board.id} />

      {posts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
          No posts yet. Share <code className="font-mono">/b/{board.slug}</code> with your users.
        </p>
      ) : (
        <Card className="divide-y divide-zinc-200">
          {posts.map((post) => (
            <div key={post.id} className="flex items-center gap-4 p-4">
              <span className="w-12 text-center text-sm font-semibold">▲ {post.voteCount}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{post.title}</p>
                <p className="text-xs text-zinc-500">by {post.authorName ?? "Anonymous"}</p>
              </div>

              {/* key: when the saved status changes, React rebuilds the dropdown with the new value */}
              <PostStatusForm key={post.status} postId={post.id} status={post.status} />

              <form action={deletePost}>
                <input type="hidden" name="postId" value={post.id} />
                <Button variant="ghost" size="sm" aria-label="Delete post">
                  <Trash2 className="size-4" aria-hidden />
                </Button>
              </form>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
