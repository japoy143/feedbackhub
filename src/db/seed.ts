/**
 * Fill the local database with demo data.
 *
 * Run with: npm run db:seed
 */

import { loadEnvConfig } from "@next/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { boards, posts, users, votes } from "./schema";

loadEnvConfig(process.cwd());

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  const db = drizzle(pool);

  console.log("🌱 Seeding database...\n");

  // 1. Clear old demo data (child tables first because of foreign keys)
  await db.delete(votes);
  await db.delete(posts);
  await db.delete(boards);
  await db.delete(users);

  // 2. Demo users (these are NOT real Clerk accounts, they only own demo data)
  const [alice, bob, carol] = await db
    .insert(users)
    .values([
      {
        clerkId: "seed_alice",
        email: "alice@example.com",
        name: "Alice",
      },
      {
        clerkId: "seed_bob",
        email: "bob@example.com",
        name: "Bob",
      },
      {
        clerkId: "seed_carol",
        email: "carol@example.com",
        name: "Carol",
      },
    ])
    .returning();

  // 3. A public demo board you can open at /b/acme-roadmap
  const [board] = await db
    .insert(boards)
    .values({
      ownerId: alice.id,
      name: "Acme Roadmap",
      slug: "acme-roadmap",
      description: "Tell us what to build next for the Acme app.",
    })
    .returning();

  // 4. Some posts with different statuses
  const insertedPosts = await db
    .insert(posts)
    .values([
      {
        boardId: board.id,
        authorId: bob.id,
        title: "Dark mode for the dashboard",
        status: "planned",
      },
      {
        boardId: board.id,
        authorId: carol.id,
        title: "Export feedback as CSV",
        status: "open",
      },
      {
        boardId: board.id,
        authorId: bob.id,
        title: "Slack notifications for new posts",
        status: "in_progress",
      },
      {
        boardId: board.id,
        authorId: carol.id,
        title: "Custom domain for public boards",
        status: "open",
      },
      {
        boardId: board.id,
        authorId: alice.id,
        title: "Markdown support in post body",
        status: "done",
      },
    ])
    .returning();

  // 5. Votes (each user can vote once per post)
  const [darkMode, csv, slack] = insertedPosts;

  await db.insert(votes).values([
    { postId: darkMode.id, userId: alice.id },
    { postId: darkMode.id, userId: bob.id },
    { postId: darkMode.id, userId: carol.id },
    { postId: csv.id, userId: alice.id },
    { postId: csv.id, userId: bob.id },
    { postId: slack.id, userId: carol.id },
  ]);

  console.log(`\n✅ Done. Open http://localhost:3000/b/${board.slug}`);

  await pool.end();
}

main().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
