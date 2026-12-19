//src/app/dashboard/page.tsx

import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CardListSkeleton } from "@/components/skeletons";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { canCreateBoard, PLANS } from "@/lib/plans";
import { CreateBoardForm } from "@/components/create-board.form";
import { getBoardsForOwner } from "@/server/boards";
import { requireUser } from "@/server/user";

export const metadata: Metadata = {
  title: "Your boards",
};

// The page is synchronous: the heading is prerendered instantly,
// and everything that needs the user streams in inside <Suspense>.
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Your boards</h1>

        <p className="text-zinc-600">Create a board, then share its public link with your users.</p>
      </div>

      <Suspense fallback={<CardListSkeleton />}>
        <BoardsSection />
      </Suspense>
    </div>
  );
}

async function BoardsSection() {
  const user = await requireUser();

  const boards = await getBoardsForOwner(user.id);

  const plan = PLANS[user.plan];

  const canCreate = canCreateBoard(user.plan, boards.length);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500">
          {boards.length} / {plan.maxBoards} boards used on the {plan.name} plan
        </p>

        {boards.length === 0 && (
          <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
            No boards yet. Create your first one →
          </p>
        )}

        {boards.map((board) => (
          <Link key={board.id} href={`/dashboard/boards/${board.id}`}>
            <Card className="transition-colors hover:border-zinc-400">
              <CardHeader>
                <CardTitle>{board.name}</CardTitle>

                <CardDescription>
                  {board.postCount} {board.postCount === 1 ? "post" : "posts"} · /b/{board.slug}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>New board</CardTitle>
        </CardHeader>

        <CardContent>
          {canCreate ? (
            <CreateBoardForm />
          ) : (
            <div className="flex flex-col gap-3 text-sm text-zinc-600">
              <p>You&apos;ve reached the {plan.name} plan limit.</p>

              <Link href="/dashboard/billing" className={buttonVariants()}>
                Upgrade to Pro
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
