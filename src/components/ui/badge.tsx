import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      color: {
        gray: "bg-zinc-100 text-zinc-700",
        blue: "bg-blue-100 text-blue-800",
        amber: "bg-amber-100 text-amber-800",
        green: "bg-green-100 text-green-800",
        violet: "bg-violet-100 text-violet-800",
      },
    },
    defaultVariants: { color: "gray" },
  },
);

type BadgeProps = Omit<React.ComponentProps<"span">, "color"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, color, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ color }), className)} {...props} />;
}
