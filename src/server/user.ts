import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { auth, currentUser } from "@clerk/nextjs/server";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { users } from "@/db/schema";

/**
 * Returns the signed-in user from OUR database (or null if signed out).
 *
 * Clerk stores the login. Our database stores everything else (plan, boards...).
 * The first time we see a Clerk user, we create a matching row ("lazy sync").
 *
 * `cache()` means: if 5 components call this during one request,
 * the database is only queried once.
 */
export const getCurrentUser = cache(async () => {
  const { userId: clerkId } = await auth();

  if (!clerkId) return null;

  const [existing] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);

  if (existing) return existing;

  // First visit: copy the basic Clerk profile into our users table.
  const clerkUser = await currentUser();

  if (!clerkUser) return null;

  const email = clerkUser.primaryEmailAddress?.emailAddress ?? "";
  const name = clerkUser.fullName ?? clerkUser.username ?? null;

  const [created] = await db
    .insert(users)
    .values({ clerkId, email, name })
    // If two requests race to create the same user, the second one just updates.
    .onConflictDoUpdate({
      target: users.clerkId,
      set: { email, name },
    })
    .returning();

  return created;
});

/**
 * Like getCurrentUser, but sends signed-out visitors to the sign-in page.
 */
export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  return user;
}
