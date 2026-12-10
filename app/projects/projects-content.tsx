"use client";

import { ScreenDeck } from "../components/screen-deck";
import { SectionLabel } from "../components/section-label";
import { TechIcons } from "../components/tech-icons";
import {
  personalProjects,
  workProjects,
  type Project,
} from "./project-data";
import { type Language, useLanguage } from "../components/language";

const projectCopy = {
  en: {
    label: "projects",
    title: "Projects",
    intro: "Projects I've built and shipped.",
    professional: "professional",
    personal: "personal",
    freelance: "freelance",
    descriptions: {
      "Munkhada Careers":
        "Careers site for Munkhada LLC (Toyota dealer in Mongolia). Job listings and applications.",
      "Nora Store Mongolia":
        "Ecommerce shop for Korean and Japanese daily goods in Mongolia. Cart and Ulaanbaatar delivery.",
      "Expanded Softsynth Plugin for MONTAGE M":
        "VST plugin that brings the MONTAGE M synthesizer into a DAW.",
      "Rec'n'Share":
        "Record audio and video with songs from your library, then share performances.",
      SEQTRAK:
        "Companion app for the SEQTRAK music production studio. Visual control of the hardware.",
      "Simple.mn": "Fintech app for payments and everyday banking in Mongolia.",
      Proportion: "See each expense as a share of income.",
      "Flashback Cam: Retro Digicam":
        "Live retro digicam looks on iPhone.",
      "Refill: Home Supplies": "Never forget filters and bulbs.",
      "JLPT Flashcard Quest": "Kanji and vocabulary quiz, N5 to N1.",
      "Scanly.mn: Хүнс, гоо сайхан":
        "Scan a food or beauty barcode and see the score.",
      "Progress Clock": "Week, month, and year as progress.",
      "Metronome Glow": "Keep time with glow, sound, and a light pulse.",
      "Anomalor - Password Manager":
        "Password generator, vault, and AutoFill.",
      "Cyber Bolt": "Endless-runner arcade game. Set the highest score.",
    },
  },
  mn: {
    label: "төслүүд",
    title: "Төслүүд",
    intro: "Миний хөгжүүлж, хэрэглээнд гаргасан төслүүд.",
    professional: "мэргэжлийн",
    personal: "хувийн",
    freelance: "фриланс",
    descriptions: {
      "Munkhada Careers":
        "Монгол дахь Toyota dealer Мөнххада ХХК-ийн careers сайт. Ажлын зар болон анкет илгээх хэсэгтэй.",
      "Nora Store Mongolia":
        "Монголд зориулсан Солонгос, Япон өдөр тутмын барааны ecommerce дэлгүүр. Сагс болон Улаанбаатар хүргэлттэй.",
      "Expanded Softsynth Plugin for MONTAGE M":
        "MONTAGE M synthesizer-ийг DAW дотор ашиглах боломжтой болгодог VST plugin.",
      "Rec'n'Share":
        "Library дахь дуутайгаа хамт аудио, видео бичиж performance-оо хуваалцах апп.",
      SEQTRAK:
        "SEQTRAK music production studio-д зориулсан companion app. Hardware-ийг visual байдлаар удирдана.",
      "Simple.mn": "Монгол дахь төлбөр, өдөр тутмын banking-д зориулсан fintech app.",
      Proportion: "Зардал бүрийг орлогын хувиар харуулна.",
      "Flashback Cam: Retro Digicam":
        "iPhone дээр live retro digicam look.",
      "Refill: Home Supplies": "Шүүлтүүр, чийдэнгээ мартахгүй.",
      "JLPT Flashcard Quest": "JLPT N5-аас N1 хүртэлх канжи, үгийн асуулт.",
      "Scanly.mn: Хүнс, гоо сайхан":
        "Хүнс, гоо сайхны бар код уншуулаад оноог нь харна.",
      "Progress Clock": "7 хоног, сар, жилийн явцыг харуулна.",
      "Metronome Glow": "Гэрэл, дуу, хөнгөн чичиргээгээр хэмнэл барина.",
      "Anomalor - Password Manager":
        "Нууц үг үүсгэгч, шифрлэгдсэн vault, AutoFill.",
      "Cyber Bolt": "Төгсгөлгүй arcade тоглоом. Хамгийн өндөр оноог тавь.",
    },
  },
  ja: {
    label: "作品",
    title: "作品",
    intro: "開発し、リリースしてきたプロジェクト。",
    professional: "仕事",
    personal: "個人",
    freelance: "フリーランス",
    descriptions: {
      "Munkhada Careers":
        "モンゴルのToyota dealerであるMunkhada LLC向け採用サイト。求人一覧と応募機能を実装。",
      "Nora Store Mongolia":
        "モンゴル向けの韓国・日本の日用品 ecommerce shop。カートとウランバートル配送に対応。",
      "Expanded Softsynth Plugin for MONTAGE M":
        "MONTAGE M synthesizerをDAW内で使えるようにするVST plugin。",
      "Rec'n'Share":
        "ライブラリ内の曲に合わせて音声・動画を録音し、performanceを共有できるアプリ。",
      SEQTRAK:
        "SEQTRAK music production studioのcompanion app。ハードウェアをvisualに操作。",
      "Simple.mn": "モンゴル向けの決済・日常 banking fintech app。",
      Proportion: "支出を収入に占める割合で表示。",
      "Flashback Cam: Retro Digicam":
        "iPhoneでライブのレトロデジカメルック。",
      "Refill: Home Supplies": "フィルターと電球を忘れない。",
      "JLPT Flashcard Quest": "JLPT N5からN1の漢字・語彙クイズ。",
      "Scanly.mn: Хүнс, гоо сайхан":
        "食品・美容品のバーコードを読み取り、スコアを表示。",
      "Progress Clock": "週、月、年の進み具合を表示。",
      "Metronome Glow": "光、音、軽い振動でテンポを刻む。",
      "Anomalor - Password Manager":
        "パスワード生成、暗号化ボルト、AutoFill。",
      "Cyber Bolt": "エンドレスランのアーケードゲーム。最高スコアを狙う。",
    },
  },
} as const satisfies Record<Language, Record<string, unknown>>;

function ProjectArticle({
  project,
  copy,
}: {
  project: Project;
  copy: (typeof projectCopy)[Language];
}) {
  const internal = project.url.startsWith("/");
  const linkProps = internal
    ? { href: project.url }
    : {
        href: project.url,
        target: "_blank" as const,
        rel: "noopener noreferrer",
      };
  const description =
    copy.descriptions[project.title as keyof typeof copy.descriptions] ??
    project.description;

  return (
    <article className="py-3">
      <div className="flex gap-3.5">
        <a
          {...linkProps}
          className="group relative mt-0.5 block h-11 w-11 shrink-0 overflow-hidden rounded-full border border-term-border bg-term-soft"
          aria-label={`${project.title} preview`}
        >
          <img
            src={project.thumbnail}
            alt=""
            width={88}
            height={88}
            loading="lazy"
            className="h-full w-full object-cover transition duration-200 group-hover:opacity-90"
          />
        </a>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-base text-term-fg">
                <a {...linkProps} className="hover:text-term-accent">
                  {project.title}
                </a>
              </h3>
              {project.freelance ? (
                <span className="text-xs text-term-accent">
                  {copy.freelance}
                </span>
              ) : null}
            </div>
            <p className="shrink-0 text-sm text-term-faint">{project.year}</p>
          </div>
          <p className="mt-1.5 text-sm leading-6 text-term-muted">
            {description}
          </p>
          <TechIcons tools={project.tools} />
        </div>
      </div>
    </article>
  );
}

function ProjectGrid({
  projects,
  copy,
}: {
  projects: Project[];
  copy: (typeof projectCopy)[Language];
}) {
  return (
    <div className="grid content-start gap-x-10 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectArticle
          key={`${project.title}-${project.year}`}
          project={project}
          copy={copy}
        />
      ))}
    </div>
  );
}

function ProjectSection({
  label,
  intro,
  projects,
  copy,
}: {
  label: string;
  intro?: string;
  projects: Project[];
  copy: (typeof projectCopy)[Language];
}) {
  return (
    <div>
      <SectionLabel>{label}</SectionLabel>
      {intro ? (
        <p className="mb-4 max-w-2xl text-sm leading-7 text-term-muted sm:text-base">
          {intro}
        </p>
      ) : null}
      <ProjectGrid projects={projects} copy={copy} />
    </div>
  );
}

export function ProjectsContent() {
  const { language } = useLanguage();
  const copy = projectCopy[language];

  return (
    <ScreenDeck
      kicker={copy.label}
      title={copy.title}
      views={[
        {
          id: "personal",
          label: copy.personal,
          node: (
            <ProjectSection
              label={copy.personal}
              projects={personalProjects}
              copy={copy}
            />
          ),
        },
        {
          id: "professional",
          label: copy.professional,
          node: (
            <ProjectSection
              label={copy.professional}
              intro={copy.intro}
              projects={workProjects}
              copy={copy}
            />
          ),
        },
      ]}
    />
  );
}
