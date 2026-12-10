import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProportionNav } from "./nav";

export const metadata: Metadata = {
  title: "Proportion",
  description:
    "Proportion is a minimal budget app for iPhone. Income and expenses stay on the device, shown as a treemap and a ring.",
};

export default function ProportionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-4 border-b border-term-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/proportion"
          className="flex items-center gap-3 hover:opacity-90"
        >
          <img
            src="/proportion/icon.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-[10px]"
          />
          <span className="text-base text-term-fg">Proportion</span>
        </Link>
        <ProportionNav />
      </header>
      {children}
    </div>
  );
}
