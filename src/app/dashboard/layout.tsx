import Link from "next/link";

import { CreditCard, LayoutGrid } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

const links = [
  {
    href: "/dashboard",
    label: "Boards",
    icon: LayoutGrid,
  },
  {
    href: "/dashboard/billing",
    label: "Billing",
    icon: CreditCard,
  },
] as const;

// The layout itself reads no user data, so it stays in the static shell.
export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-48">
        <nav className="flex gap-1 md:flex-col">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={buttonVariants({
                variant: "ghost",
                className: "justify-start",
              })}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
