"use client";

import { AppGalaxy } from "./app-galaxy";
import { useLanguage } from "./language";

export function HomeContent() {
  const { t } = useLanguage();

  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] items-center gap-4 min-[960px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] min-[960px]:grid-rows-1 min-[960px]:gap-6">
      <div className="home-name-wrap">
        <h1 className="home-name">
          <span>{t.home.given}</span>
          <span>{t.home.family}</span>
        </h1>
        <div className="home-purpose">
          <p>{t.home.purposeLead}</p>
          <p>{t.home.purpose}</p>
        </div>
      </div>
      <AppGalaxy />
    </div>
  );
}
