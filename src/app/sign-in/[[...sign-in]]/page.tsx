//src/app/sign-in/[[...sign-in]]/page.tsx

import { Suspense } from "react";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center py-16">
      {/* Clerk's prebuilt components read the URL, so they need Suspense. */}
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
