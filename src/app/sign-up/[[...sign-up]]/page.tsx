//src/app/sign-up/[[...sign-up]]/page.tsx

import { Suspense } from "react";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center py-16">
      <Suspense>
        <SignUp />
      </Suspense>
    </div>
  );
}
