//src/app/error.tsx
"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // In a real app, send this to an error tracker such as Sentry.
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-zinc-600">Please try again. If it keeps happening, contact support.</p>

      {/* retry() re-fetches the data and re-renders this part of the page */}
      <Button onClick={() => retry()}>Try again</Button>
    </div>
  );
}
