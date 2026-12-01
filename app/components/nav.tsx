"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./theme-switch";
import { LanguageSwitch, useLanguage } from "./language";

const navItems = [
  { path: "/experience", labelKey: "experience" },
  { path: "/projects", labelKey: "projects" },
  { path: "/blog", labelKey: "blog" },
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname() ?? "/";

  return (
    <nav className="mb-3 flex shrink-0 items-center justify-between gap-x-5 gap-y-2 border-b border-term-border pb-3 pt-1">
      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1">
        <Link
          href="/"
          className="text-[0.7rem] uppercase tracking-[0.18em] text-term-fg transition hover:text-term-accent"
        >
          {t.home.given} {t.home.family}
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {navItems.map((item) => {
            const active =
              pathname === item.path || pathname.startsWith(`${item.path}/`);

            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "text-term-accent underline decoration-term-accent underline-offset-4"
                    : "text-term-muted transition hover:text-term-fg"
                }
              >
                {t.nav[item.labelKey]}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3 text-sm">
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </nav>
  );
}
