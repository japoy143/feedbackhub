//src/app/dashboard/page.tsx

import { requireUser } from "@/server/user";
import { Suspense } from "react";

// Temporary version: Chapter 7 turns this into the real "Your boards" page.

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
        <Welcome />
      </Suspense>
    </div>
  );
}

async function Welcome() {
  const user = await requireUser();

  return (
    <p className="text-zinc-600">
      Signed in as <strong>{user.email}</strong>. Your database id is{" "}
      <code className="font-mono text-sm">{user.id}</code>.
    </p>
  );
}
