import Link from "next/link";
import { ArrowRight, Megaphone, ThumbsUp, Map } from "lucide-react";
import { PricingCards } from "@/components/pricing-cards";
import { buttonVariants } from "@/components/ui/button";
const features = [
  {
    icon: Megaphone,
    title: "Collect ideas",
    text: "Share one public link. Users post ideas without emailing you.",
  },
  {
    icon: ThumbsUp,
    title: "Let users vote",
    text: "The most-wanted features rise to the top automatically.",
  },
  { icon: Map, title: "Show your roadmap", text: "Mark ideas as planned, in progress or done." },
];

// This page has no request data, so Next.js prerenders it at build time.

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-20 px-4 py-16">
      <section className="flex flex-col items-center gap-6 text-center">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Stop guessing what to build next.
        </h1>

        <p className="max-w-xl text-lg text-zinc-600">
          FeedbackHub gives you a public board where customers suggest features and vote on them.
        </p>

        <div className="flex gap-3">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            Create your board
            <ArrowRight className="size-4" aria-hidden />
          </Link>

          <Link
            href="/b/acme-roadmap"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
            })}
          >
            See a demo
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-6"
          >
            <Icon className="size-6" aria-hidden />

            <h2 className="font-semibold">{title}</h2>

            <p className="text-sm text-zinc-600">{text}</p>
          </div>
        ))}
      </section>

      <section id="pricing" className="flex flex-col gap-6">
        <h2 className="text-center text-3xl font-bold">Simple pricing</h2>

        <PricingCards
          action={(planId) => (
            <Link
              href="/dashboard"
              className={buttonVariants({
                variant: planId === "pro" ? "default" : "outline",
              })}
            >
              {planId === "pro" ? "Start with Pro" : "Start for free"}
            </Link>
          )}
        />
      </section>
    </div>
  );
}
