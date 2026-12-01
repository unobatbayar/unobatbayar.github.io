"use client";

import type { ReactNode } from "react";
import { ScreenDeck } from "../components/screen-deck";
import { SectionLabel } from "../components/section-label";
import {
  education,
  experienceBasics,
  skillGroups,
  volunteer,
  workExperience,
} from "./experience-data";
import {
  languageOptions,
  type Language,
  useLanguage,
} from "../components/language";

const experienceCopy = {
  en: {
    label: "experience",
    title: "Experience",
    total: "total",
    current: "Present",
    sections: {
      work: "work",
      skills: "skills",
      education: "education",
      volunteer: "volunteer",
      profiles: "profiles",
      intern: "intern",
    },
    basics: {
      location: "Ulaanbaatar, Mongolia",
      totalExp: "7 years",
      summary: "I currently work at ODIN Tech Lab, building products with AI.",
      earlier:
        "Before this, I worked on electronic music instrument apps at Yamaha.",
      objective:
        "Build solid software and help teammates learn in a collaborative team.",
    },
    skillGroups: [
      {
        label: "languages",
        items: ["C#", "Java", "C++", "Python", "TypeScript", "SQL", "Swift"],
      },
      {
        label: "frameworks",
        items: ["Next.js", "FastAPI", "SwiftUI"],
      },
      {
        label: "technologies",
        items: [
          "Algorithms",
          "Data Structures",
          "Mobile",
          "Web",
          "Backend",
          "ORM",
        ],
      },
      {
        label: "databases",
        items: ["Firebase", "PostgreSQL"],
      },
      {
        label: "practices",
        items: [
          "Component-based architecture",
          "Agile methodology",
          "Design patterns",
          "Test-driven development",
          "MVC",
        ],
      },
      {
        label: "tools",
        items: ["Xcode", "Unity 3D", "Docker", "Android Studio"],
      },
    ],
    work: {
      "0": {
        position: "Software Engineer",
        years: "",
        bullets: [
          "Building products with AI.",
          "Side work on a video management system and AWS.",
        ],
      },
      "1": {
        position: "Software Engineer",
        years: "5 years",
        bullets: [
          "Worked on SEQTRAK in Unity (iOS, macOS, Android, Windows), integrating with musical hardware. Built GUI, effect graphs, plugins, and server/API connections over two years.",
          "Maintained Rec'n'Share for iOS and Android. Improved song loading performance by 47%, fixed crashes, and added features from user feedback. Integrated a sound division library.",
          "Built GUI components for the Expanded SoftSynth VST plugin in C++ for the MONTAGE M (v1.0, v2.0).",
          "Built and maintained Next.js apps for Yamaha product portfolio management and internal employee metrics.",
        ],
      },
      "2": {
        position: "Software Engineer",
        years: "2 years",
        bullets: [
          "Android development and launch of the Simple fintech app.",
          "Refactored and debugged code.",
          "Developed backend APIs using Spring Boot.",
        ],
      },
      "3": {
        position: "Software Engineer Intern",
        years: "3 months",
        bullets: [
          "Added a Transpose function for Soundmondo app using C# and Xamarin.",
          "Built an automated testing tool with iOS, SwitchBot, and IFTTT for MONTAGE M.",
        ],
      },
    },
    education: {
      study: "BSc with Hons, Computer Science with Business Management",
    },
    volunteer: {
      position: "Volunteer",
      summaries: {
        "1": "Volunteered at Tokyo Pride 2025, assisting at the Yamaha Corporation booth.",
        "2": "Volunteered at Kids' AU 2026.",
      },
    },
  },
  mn: {
    label: "туршлага",
    title: "Туршлага",
    total: "нийт",
    current: "Одоо",
    sections: {
      work: "ажлын туршлага",
      skills: "чадвар",
      education: "боловсрол",
      volunteer: "сайн дурын ажил",
      profiles: "профайл",
      intern: "дадлага",
    },
    basics: {
      location: "Улаанбаатар, Монгол",
      totalExp: "7 жил",
      summary: "Одоо ODIN Tech Lab-д AI-аар бүтээгдэхүүн хөгжүүлж байна.",
      earlier:
        "Үүнээс өмнө Yamaha-д электрон хөгжмийн хэрэгслийн аппууд дээр ажиллаж байсан.",
      objective:
        "Чанартай software бүтээж, хамт олонтойгоо мэдлэгээ хуваалцан ажиллах.",
    },
    skillGroups: [
      {
        label: "хэл",
        items: ["C#", "Java", "C++", "Python", "TypeScript", "SQL", "Swift"],
      },
      {
        label: "framework",
        items: ["Next.js", "FastAPI", "SwiftUI"],
      },
      {
        label: "технологи",
        items: [
          "Алгоритм",
          "Өгөгдлийн бүтэц",
          "Мобайл",
          "Веб",
          "Backend",
          "ORM",
        ],
      },
      {
        label: "өгөгдлийн сан",
        items: ["Firebase", "PostgreSQL"],
      },
      {
        label: "арга барил",
        items: [
          "Component-based architecture",
          "Agile аргачлал",
          "Design pattern",
          "Test-driven development",
          "MVC",
        ],
      },
      {
        label: "хэрэгсэл",
        items: ["Xcode", "Unity 3D", "Docker", "Android Studio"],
      },
    ],
    work: {
      "0": {
        position: "Software Engineer",
        years: "",
        bullets: [
          "AI-аар бүтээгдэхүүн хөгжүүлж байна.",
          "Хажуугаар нь video management system болон AWS дээр ажилладаг.",
        ],
      },
      "1": {
        position: "Software Engineer",
        years: "5 жил",
        bullets: [
          "SEQTRAK дээр Unity ашиглан iOS, macOS, Android, Windows хувилбаруудыг хөгжүүлсэн. Хөгжмийн төхөөрөмжтэй холболт, GUI, effect graph, plugin, server/API холболт дээр хоёр жил ажилласан.",
          "Rec'n'Share-ийн iOS болон Android хувилбарыг хөгжүүлж, засварласан. Дуу ачаалах хурдыг 47% сайжруулж, crash засаж, хэрэглэгчдийн санал дээр үндэслэн шинэ боломжууд нэмсэн.",
          "MONTAGE M-д зориулсан Expanded SoftSynth VST plugin-ийн GUI component-уудыг C++ дээр хөгжүүлсэн.",
          "Yamaha-ийн бүтээгдэхүүний portfolio management болон ажилтны metric-д зориулсан Next.js дотоод аппууд хөгжүүлж, арчилсан.",
        ],
      },
      "2": {
        position: "Software Engineer",
        years: "2 жил",
        bullets: [
          "Simple fintech app-ийн Android хөгжүүлэлт болон launch-д ажилласан.",
          "Код refactor хийж, bug зассан.",
          "Spring Boot ашиглан backend API хөгжүүлсэн.",
        ],
      },
      "3": {
        position: "Software Engineer Intern",
        years: "3 сар",
        bullets: [
          "Soundmondo app-д C# болон Xamarin ашиглан Transpose function нэмсэн.",
          "MONTAGE M-д зориулсан iOS, SwitchBot, IFTTT ашигласан автомат тестийн хэрэгсэл бүтээсэн.",
        ],
      },
    },
    education: {
      study: "BSc with Hons, Computer Science with Business Management",
    },
    volunteer: {
      position: "Сайн дурын ажилтан",
      summaries: {
        "1": "Tokyo Pride 2025 дээр Yamaha Corporation-ийн booth-д тусалж сайн дурын ажил хийсэн.",
        "2": "Kids' AU 2026 дээр сайн дурын ажил хийсэн.",
      },
    },
  },
  ja: {
    label: "経歴",
    title: "経歴",
    total: "合計",
    current: "現在",
    sections: {
      work: "職務経歴",
      skills: "スキル",
      education: "学歴",
      volunteer: "ボランティア",
      profiles: "プロフィール",
      intern: "インターン",
    },
    basics: {
      location: "ウランバートル、モンゴル",
      totalExp: "7年",
      summary:
        "現在はODIN Tech Labで、AIを使ってプロダクトを開発しています。",
      earlier: "以前はYamahaで電子楽器向けアプリに携わっていました。",
      objective:
        "堅実なソフトウェアを作り、チームで学び合いながら働くこと。",
    },
    skillGroups: [
      {
        label: "言語",
        items: ["C#", "Java", "C++", "Python", "TypeScript", "SQL", "Swift"],
      },
      {
        label: "フレームワーク",
        items: ["Next.js", "FastAPI", "SwiftUI"],
      },
      {
        label: "技術",
        items: [
          "アルゴリズム",
          "データ構造",
          "モバイル",
          "Web",
          "バックエンド",
          "ORM",
        ],
      },
      {
        label: "データベース",
        items: ["Firebase", "PostgreSQL"],
      },
      {
        label: "開発手法",
        items: [
          "コンポーネント設計",
          "Agile",
          "デザインパターン",
          "Test-driven development",
          "MVC",
        ],
      },
      {
        label: "ツール",
        items: ["Xcode", "Unity 3D", "Docker", "Android Studio"],
      },
    ],
    work: {
      "0": {
        position: "ソフトウェアエンジニア",
        years: "",
        bullets: [
          "AIでプロダクトを開発しています。",
          "同じ会社で、映像管理システムとAWSのサイドワークも担当。",
        ],
      },
      "1": {
        position: "ソフトウェアエンジニア",
        years: "5年",
        bullets: [
          "UnityでSEQTRAKのiOS、macOS、Android、Windows版に携わり、音楽ハードウェア連携、GUI、effect graph、plugin、server/API連携を約2年間担当。",
          "Rec'n'ShareのiOS/Android版を保守。楽曲読み込み性能を47%改善し、クラッシュ修正とユーザー要望に基づく機能追加を実施。",
          "MONTAGE M向けExpanded SoftSynth VST pluginのGUI componentをC++で開発。",
          "Yamahaの製品portfolio管理と社内employee metrics向けNext.jsアプリを開発・保守。",
        ],
      },
      "2": {
        position: "ソフトウェアエンジニア",
        years: "2年",
        bullets: [
          "Simple fintech appのAndroid開発とリリースに携わった。",
          "コードのリファクタリングとデバッグを担当。",
          "Spring Bootでbackend APIを開発。",
        ],
      },
      "3": {
        position: "ソフトウェアエンジニア インターン",
        years: "3か月",
        bullets: [
          "C#とXamarinでSoundmondo appにTranspose機能を追加。",
          "MONTAGE M向けにiOS、SwitchBot、IFTTTを使った自動テストツールを構築。",
        ],
      },
    },
    education: {
      study: "BSc with Hons, Computer Science with Business Management",
    },
    volunteer: {
      position: "ボランティア",
      summaries: {
        "1": "Tokyo Pride 2025でYamaha Corporationのブース運営をサポート。",
        "2": "Kids' AU 2026でボランティアとして参加。",
      },
    },
  },
} as const satisfies Record<Language, Record<string, unknown>>;

function BulletText({
  text,
  links,
}: {
  text: string;
  links?: { label: string; href: string }[];
}) {
  if (!links?.length) {
    return <>{text}</>;
  }

  const parts: ReactNode[] = [];
  let remaining = text;

  links.forEach((link, index) => {
    const matchIndex = remaining.indexOf(link.label);
    if (matchIndex === -1) {
      return;
    }

    if (matchIndex > 0) {
      parts.push(remaining.slice(0, matchIndex));
    }

    parts.push(
      <a
        key={`${link.href}-${index}`}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-term-accent underline underline-offset-2 hover:opacity-80"
      >
        {link.label}
      </a>
    );

    remaining = remaining.slice(matchIndex + link.label.length);
  });

  if (remaining) {
    parts.push(remaining);
  }

  return <>{parts}</>;
}

function formatExperienceDate(dateString: string, language: Language): string {
  return new Date(dateString).toLocaleDateString(
    languageOptions[language].locale,
    {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }
  );
}

function formatDateRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean,
  language: Language,
  current: string
): string {
  const start = formatExperienceDate(startDate, language);

  if (isCurrent || !endDate) {
    return `${start} - ${current}`;
  }

  return `${start} - ${formatExperienceDate(endDate, language)}`;
}

function formatVolunteerDateRange(
  startDate: string,
  endDate: string,
  language: Language
): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const sameMonth =
    start.getUTCFullYear() === end.getUTCFullYear() &&
    start.getUTCMonth() === end.getUTCMonth();

  if (!sameMonth || start.getUTCDate() === end.getUTCDate()) {
    return formatDateRange(startDate, endDate, false, language, "");
  }

  const startDay = start.getUTCDate();
  const endDay = end.getUTCDate();

  if (language === "ja") {
    return `${start.getUTCFullYear()}年${start.getUTCMonth() + 1}月${startDay}-${endDay}日`;
  }

  const month = new Intl.DateTimeFormat(languageOptions[language].locale, {
    month: "short",
    timeZone: "UTC",
  }).format(start);

  return `${month} ${startDay}-${endDay}, ${start.getUTCFullYear()}`;
}

export function ExperienceContent() {
  const { language } = useLanguage();
  const copy = experienceCopy[language];

  const jobViews = workExperience.map((job, jobIndex) => {
    const jobCopy = copy.work[job.id as keyof typeof copy.work];
    const label =
      job.id === "3"
        ? copy.sections.intern
        : job.name.replace(/ Corporation| Group| Tech Lab/g, "");

    return {
      id: `job-${job.id}`,
      label,
      node: (
        <div className="flex h-full min-h-0 flex-col overflow-hidden">
          <div className="my-auto">
          {jobIndex === 0 ? (
            <div className="mb-6 max-w-2xl space-y-2">
              <p className="text-sm leading-7 text-term-muted sm:text-base">
                {copy.basics.summary}
              </p>
              <p className="text-sm leading-7 text-term-muted sm:text-base">
                {copy.basics.earlier}
              </p>
              <p className="text-sm text-term-faint">
                {copy.basics.location} · {copy.basics.totalExp} {copy.total}
              </p>
            </div>
          ) : null}
          <article>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="text-base text-term-fg">
                      {jobCopy.position}
                    </h3>
                    <p className="mt-1 text-sm text-term-muted">
                      {job.url ? (
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-term-accent"
                        >
                          {job.name}
                        </a>
                      ) : (
                        job.name
                      )}
                    </p>
                  </div>
                  <div className="shrink-0 text-sm text-term-faint sm:text-right">
                    <p>
                      {formatDateRange(
                        job.startDate,
                        job.endDate,
                        job.isWorkingHere,
                        language,
                        copy.current
                      )}
                    </p>
                    {jobCopy.years ? (
                      <p className="mt-0.5">{jobCopy.years}</p>
                    ) : null}
                  </div>
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-term-muted">
                  {jobCopy.bullets.map((text, index) => (
                    <li key={`${job.id}-${index}`}>
                      <BulletText text={text} links={job.bullets[index]?.links} />
                    </li>
                  ))}
                </ul>
              </article>
          </div>
        </div>
      ),
    };
  });

  const views = [
    ...jobViews,
    {
      id: "skills",
      label: copy.sections.skills,
      node: (
        <section className="flex h-full min-h-0 flex-col overflow-hidden">
          <div className="my-auto">
          <SectionLabel>{copy.sections.skills}</SectionLabel>
        <div className="divide-y divide-term-border border-t border-term-border">
          {skillGroups.map((group, index) => {
            const skillCopy = copy.skillGroups[index];

            return (
              <div
                key={group.label}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-8"
              >
                <h3 className="w-28 shrink-0 text-sm text-term-faint">
                  {skillCopy.label}
                </h3>
                <p className="text-sm leading-6 text-term-muted">
                  {skillCopy.items.join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
          </div>
        </section>
      ),
    },
    {
      id: "education",
      label: copy.sections.education,
      node: (
        <div className="flex h-full min-h-0 flex-col overflow-hidden">
          <div className="my-auto flex flex-col gap-8">
          <section>
            <SectionLabel>{copy.sections.education}</SectionLabel>
        <div className="divide-y divide-term-border border-t border-term-border">
          {education.map((item) => (
            <article key={item.id} className="py-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h3 className="text-base text-term-fg">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-term-accent"
                      >
                        {item.institution}
                      </a>
                    ) : (
                      item.institution
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-term-muted">
                    {copy.education.study}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-term-faint">
                  {formatDateRange(
                    item.startDate,
                    item.endDate,
                    false,
                    language,
                    copy.current
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
          </section>
          <section>
            <SectionLabel>{copy.sections.volunteer}</SectionLabel>
        <div className="divide-y divide-term-border border-t border-term-border">
          {volunteer.map((item) => (
            <article key={item.id} className="py-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h3 className="text-base text-term-fg">
                    {copy.volunteer.position}
                  </h3>
                  <p className="mt-1 text-sm text-term-muted">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-term-accent underline underline-offset-2 hover:opacity-80"
                      >
                        {item.organization}
                      </a>
                    ) : (
                      item.organization
                    )}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-term-faint">
                  {formatVolunteerDateRange(
                    item.startDate,
                    item.endDate,
                    language
                  )}
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-term-muted">
                {
                  copy.volunteer.summaries[
                    item.id as keyof typeof copy.volunteer.summaries
                  ]
                }
              </p>
            </article>
          ))}
        </div>
          </section>
          {experienceBasics.profiles.length > 0 ? (
          <>
            <SectionLabel>{copy.sections.profiles}</SectionLabel>
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-term-border pt-4 text-sm text-term-muted">
              {experienceBasics.profiles.map((profile) =>
                profile.url ? (
                  <a
                    key={profile.network}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-term-accent hover:underline"
                  >
                    {profile.network.toLowerCase()}
                  </a>
                ) : (
                  <span key={profile.network}>
                    {profile.network.toLowerCase()}
                    {profile.username ? ` · ${profile.username}` : ""}
                  </span>
                )
              )}
            </div>
          </>
        ) : null}
          <p className="max-w-2xl text-sm leading-6 text-term-faint">
            {copy.basics.objective}
          </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <ScreenDeck kicker={copy.label} title={copy.title} views={views} />
  );
}
