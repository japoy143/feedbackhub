import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Every URL that starts with /dashboard requires a signed-in user.
const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (isProtectedRoute(request)) {
    await auth.protect(); // Redirects signed-out users to /sign-in
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",

    // Always run for API routes.
    "/(api|trpc)(.*)",

    // Always run for Clerk's frontend API routes.
    "/clerk/(.*)",
  ],
};
