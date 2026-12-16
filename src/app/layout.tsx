import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FeedbackHub — collect & prioritize feature requests",
    template: "%s | FeedbackHub",
  },
  description: "Create a public feedback board, let users vote, and ship what matters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* With Cache Components, ClerkProvider goes INSIDE <body>. */}
        <ClerkProvider>
          <SiteHeader />

          <main className="flex-1">{children}</main>

          <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500">
            Built with Next.js, PostgreSQL, Clerk and Stripe.
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
