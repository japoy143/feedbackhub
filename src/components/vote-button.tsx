//src/components/vote-button.tsx
"use client";
import { useOptimistic, useTransition } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { toggleVote } from "@/app/actions/posts";

type VoteButtonProps = {
  postId: string;
  boardSlug: string;
  voteCount: number;
  hasVoted: boolean;
  isSignedIn: boolean;
};

const boxClasses =
  "flex w-14 shrink-0 flex-col items-center rounded-lg border py-2 text-sm font-semibold transition-colors";

export function VoteButton({
  postId,
  boardSlug,
  voteCount,
  hasVoted,
  isSignedIn,
}: VoteButtonProps) {
  const [isPending, startTransition] = useTransition();

  // Show the new vote count IMMEDIATELY, before the server answers.
  // If the server action fails, React automatically rolls back to the real value.
  const [optimistic, setOptimistic] = useOptimistic({ voteCount, hasVoted }, (current) => ({
    hasVoted: !current.hasVoted,
    voteCount: current.voteCount + (current.hasVoted ? -1 : 1),
  }));

  if (!isSignedIn) {
    return (
      <Link
        href={`/sign-in?redirect_url=/b/${boardSlug}`}
        className={cn(boxClasses, "border-zinc-200 text-zinc-700 hover:bg-zinc-50")}
        aria-label="Sign in to vote"
      >
        <ChevronUp className="size-4" aria-hidden />
        {voteCount}
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={isPending}
      aria-pressed={optimistic.hasVoted}
      aria-label={optimistic.hasVoted ? "Remove vote" : "Vote"}
      onClick={() =>
        startTransition(async () => {
          setOptimistic(null);
          await toggleVote(postId, boardSlug);
        })
      }
      className={cn(
        boxClasses,
        optimistic.hasVoted
          ? "border-zinc-900 bg-zinc-900 text-white"
          : "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
      )}
    >
      <ChevronUp className="size-4" aria-hidden />
      {optimistic.voteCount}
    </button>
  );
}
