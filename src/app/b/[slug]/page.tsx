//src/app/b/[slug]/page.tsx
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreatePostForm } from "@/components/create-post-form";
import { CardListSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VoteButton } from "@/components/vote-button";
import { getPostsForBoard } from "@/server/posts";
import { getCurrentUser } from "@/server/user";
import { getBoardBySlug } from "@/server/boards";

export default function PublicBoardPage({ params }: PageProps<"/b/[slug]">) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Suspense fallback={<CardListSkeleton rows={5} />}>
        <BoardContent params={params} />
      </Suspense>
    </div>
  );
}

async function BoardContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const board = await getBoardBySlug(slug);
  if (!board) notFound();

  // Visitors don't need to be signed in to READ a board.
  const user = await getCurrentUser();
  const posts = await getPostsForBoard(board.id, user?.id ?? null);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold">{board.name}</h1>
        {board.description && <p className="mt-1 text-zinc-600">{board.description}</p>}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <section className="flex flex-col gap-3" aria-label="Ideas">
          {posts.length === 0 && (
            <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
              No ideas yet. Be the first!
            </p>
          )}

          {posts.map((post) => (
            <Card key={post.id} className="flex gap-4 p-4">
              <VoteButton
                postId={post.id}
                boardSlug={board.slug}
                voteCount={post.voteCount}
                hasVoted={post.hasVoted}
                isSignedIn={Boolean(user)}
              />
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{post.title}</h2>
                  <StatusBadge status={post.status} />
                </div>
                {post.body && <p className="text-sm text-zinc-600">{post.body}</p>}
                <p className="text-xs text-zinc-400">by {post.authorName ?? "Anonymous"}</p>
              </div>
            </Card>
          ))}
        </section>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Suggest an idea</CardTitle>
          </CardHeader>
          <CardContent>
            {user ? (
              <CreatePostForm boardId={board.id} />
            ) : (
              <Link
                href={`/sign-in?redirect_url=/b/${board.slug}`}
                className={buttonVariants({ className: "w-full" })}
              >
                Sign in to post
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
