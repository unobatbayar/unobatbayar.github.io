"use client";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Footer from "./footer";
import { Navbar } from "./nav";
import { PagedStage } from "./paged-stage";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullScreenRoute = pathname?.startsWith("/learn-japanese");

  useEffect(() => {
    if (isFullScreenRoute) return;
    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
    };
  }, [isFullScreenRoute]);

  if (isFullScreenRoute) {
    return (
      <>
        {children}
        <Analytics />
        <SpeedInsights />
      </>
    );
  }

  return (
    <main className="flex h-dvh w-full max-w-none flex-col overflow-hidden px-4 pb-4 pt-4 sm:px-8 lg:px-12 xl:px-16">
      <Navbar />
      <div className="min-h-0 flex-1">
        <PagedStage>{children}</PagedStage>
      </div>
      <Footer compact />
      <Analytics />
      <SpeedInsights />
    </main>
  );
}
