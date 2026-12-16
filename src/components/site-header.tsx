import { Suspense } from "react";

import Link from "next/link";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

import { MessageSquareText } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <MessageSquareText className="size-5" aria-hidden />
          FeedbackHub
        </Link>

        {/* Show reads the login cookie, so it must sit inside Suspense. */}
        <Suspense fallback={<div className="h-8 w-40" />}>
          <nav className="flex items-center gap-2">
            <Show when="signed-out">
              <SignInButton>
                <button
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                  })}
                >
                  Sign in
                </button>
              </SignInButton>

              <SignUpButton>
                <button
                  className={buttonVariants({
                    size: "sm",
                  })}
                >
                  Get started
                </button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <Link
                href="/dashboard"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                })}
              >
                Dashboard
              </Link>

              <UserButton />
            </Show>
          </nav>
        </Suspense>
      </div>
    </header>
  );
}
