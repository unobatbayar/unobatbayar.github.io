"use client";

import { SectionLabel } from "../components/section-label";
import { type Language, useLanguage } from "../components/language";
import {
  AppFeatures,
  AppLegalLinks,
  AppStoreBadge,
} from "../components/app-landing";

/** Set this to the App Store URL when the listing is live. Null shows Coming soon. */
const APP_STORE_URL: string | null = null;

const copy = {
  en: {
    kicker: "proportion",
    headline: "Your money, in proportion.",
    intro:
      "A minimal budget app for iPhone. Enter your income and the expenses you already pay. Each one becomes a block sized by its share, with what is left over beside them.",
    comingSoon: "Coming soon to the App Store",
    screens: [
      {
        src: "/proportion/home.png",
        alt: "Proportion treemap. Left over, rent, daycare, groceries, and smaller expenses sized by share of income.",
      },
      {
        src: "/proportion/detail.png",
        alt: "Lunch detail with daily, yearly, and 10-year cost, work time, and comparisons with other expenses.",
      },
      {
        src: "/proportion/add.png",
        alt: "New expense sheet for a monthly gym cost, with emoji, color, and category.",
      },
      {
        src: "/proportion/ring.png",
        alt: "Allocation ring of the same income split, with left over in the center.",
      },
    ],
    features: [
      {
        name: "Treemap",
        detail:
          "Each expense is a block sized by its share of income, next to a Left over block.",
      },
      {
        name: "Ring",
        detail: "The same split as an allocation ring.",
      },
      {
        name: "Insights",
        detail:
          "Tap a block for the daily and yearly cost, and how it compares with your other expenses.",
      },
      {
        name: "Work time",
        detail:
          "Hours or workdays an expense costs, plus the 10-year total. Included with Pro.",
      },
      {
        name: "On device",
        detail:
          "Income and expenses stay on the phone. No bank, no account, no sign-in, no daily log.",
      },
      {
        name: "Free",
        detail:
          "Income, up to 10 expenses, the treemap, the ring, and basic insights. iPhone on iOS 17 or later.",
      },
    ],
    premium:
      "Pro is optional: $0.99 a month, $4.99 a year, or $9.99 once. It unlocks unlimited expenses, the work-time and 10-year insights, and extra color themes. Monthly and yearly plans renew unless you cancel at least 24 hours before the period ends, in your Apple ID settings. Lifetime does not renew. Restore Purchases uses the same Apple ID. Payment is handled by Apple.",
    privacy:
      "Income and expenses stay on the device with SwiftData. There is no account, no analytics, no third-party SDKs, and no permissions. Purchases go through Apple.",
  },
  mn: {
    kicker: "proportion",
    headline: "Мөнгөө хувь хэмжээгээр.",
    intro:
      "iPhone-д зориулсан минимал төсвийн апп. Орлого болон тогтмол зардалаа нэг удаа оруулна. Зардал бүр орлогод эзлэх хувиараа блок болж, үлдэгдэл нь хажууд нь харагдана.",
    comingSoon: "App Store-д удахгүй",
    screens: [
      {
        src: "/proportion/home.png",
        alt: "Proportion treemap. Left over, түрээс, цэцэрлэг, хүнс болон жижиг зардлууд орлогын хувиар.",
      },
      {
        src: "/proportion/detail.png",
        alt: "Lunch дэлгэрэнгүй: өдөр, жил, 10 жилийн өртөг, ажлын цаг, бусад зардалтай харьцуулалт.",
      },
      {
        src: "/proportion/add.png",
        alt: "Шинэ зардал: сарын gym, emoji, өнгө, ангилал.",
      },
      {
        src: "/proportion/ring.png",
        alt: "Ижил орлогын хуваалтын allocation ring, голд нь үлдэгдэл.",
      },
    ],
    features: [
      {
        name: "Treemap",
        detail:
          "Зардал бүр орлогод эзлэх хувиараа блок болж, Left over блок хажууд нь.",
      },
      {
        name: "Ring",
        detail: "Ижил хуваалтыг allocation ring-ээр.",
      },
      {
        name: "Insight",
        detail:
          "Блок дээр дарахад өдөр, жилийн өртөг, бусад зардалтай харьцуулалт гарна.",
      },
      {
        name: "Ажлын цаг",
        detail:
          "Зардал хэдэн цаг эсвэл ажлын өдөр болох, мөн 10 жилийн нийт. Pro-д багтана.",
      },
      {
        name: "Төхөөрөмж дээр",
        detail:
          "Орлого, зардал утсан дээр үлдэнэ. Банк холбохгүй, account байхгүй, sign-in байхгүй, өдөр бүр тэмдэглэхгүй.",
      },
      {
        name: "Үнэгүй",
        detail:
          "Орлого, 10 хүртэлх зардал, treemap, ring, үндсэн insight. iPhone, iOS 17 буюу түүнээс шинэ.",
      },
    ],
    premium:
      "Pro нь optional. Сард $0.99, жилд $4.99, эсвэл нэг удаа $9.99. Хязгааргүй зардал, ажлын цаг болон 10 жилийн insight, нэмэлт өнгөний theme-г нээнэ. Сар, жилийн төлөвлөгөө хугацаа дуусахаас дор хаяж 24 цагийн өмнө Apple ID settings-ээс цуцлаагүй бол сунгагдана. Lifetime сунгахгүй. Restore Purchases ижил Apple ID ашиглана. Төлбөрийг Apple хийнэ.",
    privacy:
      "Орлого, зардал SwiftData-аар төхөөрөмж дээр үлдэнэ. Account байхгүй, analytics байхгүй, third-party SDK байхгүй, permission асуухгүй. Худалдан авалтыг Apple боловсруулна.",
  },
  ja: {
    kicker: "proportion",
    headline: "お金を、割合で。",
    intro:
      "iPhone向けのミニマルな家計アプリ。収入と、すでに払っている支出を一度入れると、それぞれが収入に占める割合の大きさのブロックになります。残りも同じ画面に並びます。",
    comingSoon: "App Storeに近日公開",
    screens: [
      {
        src: "/proportion/home.png",
        alt: "Proportionのツリーマップ。残り、家賃、保育、食費、小さな支出が収入に占める割合の大きさ。",
      },
      {
        src: "/proportion/detail.png",
        alt: "ランチの詳細。1日、1年、10年のコスト、労働時間、ほかの支出との比較。",
      },
      {
        src: "/proportion/add.png",
        alt: "新しい支出。月額のジム、絵文字、色、カテゴリ。",
      },
      {
        src: "/proportion/ring.png",
        alt: "同じ収入の内訳を示す配分リング。中央に残り。",
      },
    ],
    features: [
      {
        name: "ツリーマップ",
        detail: "支出は収入に占める割合のブロックになり、残りはその隣です。",
      },
      {
        name: "リング",
        detail: "同じ内訳を配分リングで表示します。",
      },
      {
        name: "インサイト",
        detail: "ブロックをタップすると、1日と1年のコスト、ほかの支出との比較が出ます。",
      },
      {
        name: "労働時間",
        detail: "その支出が何時間、または何労働日か。10年の合計も。Proに含まれます。",
      },
      {
        name: "端末内",
        detail:
          "収入と支出は端末に残ります。銀行連携、アカウント、サインイン、毎日の記録はありません。",
      },
      {
        name: "無料",
        detail:
          "収入、支出10件まで、ツリーマップ、リング、基本のインサイト。iPhone、iOS 17以降。",
      },
    ],
    premium:
      "Proは任意です。月$0.99、年$4.99、または買い切り$9.99。支出の無制限、労働時間と10年のインサイト、追加のカラーテーマが開きます。月額と年額は、期間終了の24時間前までにApple IDの設定で解約しない限り更新されます。買い切りは更新しません。Restore Purchasesは同じApple IDを使います。支払いはAppleが処理します。",
    privacy:
      "収入と支出はSwiftDataで端末に残ります。アカウント、analytics、サードパーティSDK、権限の要求はありません。購入はApple経由です。",
  },
} as const satisfies Record<Language, Record<string, unknown>>;

export function ProportionContent() {
  const { language, t } = useLanguage();
  const page = copy[language];

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="cyber-text text-sm">// {page.kicker}</p>
        <h1 className="text-2xl text-term-fg sm:text-3xl">{page.headline}</h1>
        <p className="max-w-2xl text-sm leading-7 text-term-muted sm:text-base">
          {page.intro}
        </p>
        {APP_STORE_URL ? (
          <AppStoreBadge href={APP_STORE_URL} src="/proportion/app-store.svg" />
        ) : (
          <p className="inline-flex w-fit items-center rounded-full border border-term-border px-4 py-2 text-sm text-term-fg">
            {page.comingSoon}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <SectionLabel>{t.landing.screens}</SectionLabel>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {page.screens.map((screen) => (
            <img
              key={screen.src}
              src={screen.src}
              alt={screen.alt}
              width={780}
              height={1695}
              className="mx-auto h-auto max-h-[min(28dvh,260px)] w-auto max-w-full rounded-xl border border-term-border sm:max-h-[min(62dvh,640px)]"
            />
          ))}
        </div>
      </section>

      <AppFeatures features={[...page.features]} />

      <section className="space-y-3">
        <SectionLabel>{t.landing.premium}</SectionLabel>
        <p className="max-w-2xl text-sm leading-7 text-term-muted sm:text-base">
          {page.premium}
        </p>
      </section>

      <section className="space-y-3">
        <SectionLabel>{t.landing.privacy}</SectionLabel>
        <p className="max-w-2xl text-sm leading-7 text-term-muted sm:text-base">
          {page.privacy}
        </p>
        <AppLegalLinks base="/proportion" support />
      </section>
    </div>
  );
}
