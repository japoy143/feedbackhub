//src/components/submit-button.tsx

"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

type SubmitButtonProps = React.ComponentProps<typeof Button> & {
  pendingText?: string;
};

/**
 * A submit button that disables itself while its <form> is submitting.
 *
 * useFormStatus() only works inside a component rendered INSIDE the <form>.
 */
export function SubmitButton({ children, pendingText, ...props }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} aria-disabled={pending} {...props}>
      {pending ? (pendingText ?? "Saving...") : children}
    </Button>
  );
}
