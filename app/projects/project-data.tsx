import type { TechName } from "../components/tech-icons";

export interface Project {
  title: string;
  year: number | string;
  description: string;
  tools: readonly TechName[];
  url: string;
  thumbnail: string;
  /** Client / contract work (vs employment or own product) */
  freelance?: boolean;
}

export const workProjects: Project[] = [
  {
    title: "Munkhada Careers",
    year: 2026,
    description:
      "Careers site for Munkhada LLC (Toyota dealer in Mongolia). Job listings and applications.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://careers.munkhada.mn/",
    thumbnail: "/projects/munkhada-careers.jpg",
    freelance: true,
  },
  {
    title: "Nora Store Mongolia",
    year: 2026,
    description:
      "Ecommerce shop for Korean and Japanese daily goods in Mongolia. Cart and Ulaanbaatar delivery.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://noramongolia.shop/",
    thumbnail: "/projects/nora-store.jpg",
    freelance: true,
  },
  {
    title: "Expanded Softsynth Plugin for MONTAGE M",
    year: "2024-2024",
    description:
      "VST plugin that brings the MONTAGE M synthesizer into a DAW.",
    tools: ["C++", "JUCE", "Visual Studio", "Xcode"],
    url: "https://usa.yamaha.com/products/music_production/apps/esp_montagem/index.html",
    thumbnail: "/projects/esp-montage.jpg",
  },
  {
    title: "Rec'n'Share",
    year: "2023-2023",
    description:
      "Record audio and video with songs from your library, then share performances.",
    tools: ["SwiftUI", "Swift", "Objective-C", "Xcode", "Kotlin"],
    url: "https://apps.apple.com/us/app/recnshare/id1162569825",
    thumbnail: "/projects/recnshare.jpg",
  },
  {
    title: "SEQTRAK",
    year: "2021-2023",
    description:
      "Companion app for the SEQTRAK music production studio. Visual control of the hardware.",
    tools: [
      "Unity 3D",
      "C#",
      "Android",
      "Windows",
      "macOS",
      "Xcode",
      "Visual Studio Code",
    ],
    url: "https://apps.apple.com/us/app/seqtrak/id1544687021",
    thumbnail: "/projects/seqtrak.jpg",
  },
  {
    title: "Simple.mn",
    year: "2019-2021",
    description:
      "Fintech app for payments and everyday banking in Mongolia.",
    tools: ["Java", "Android Studio", "Spring Boot"],
    url: "https://play.google.com/store/apps/details?id=mn.mllc.ashid&gl=MN",
    thumbnail: "/projects/simple-mn.jpg",
  },
];

export const personalProjects: Project[] = [
  {
    title: "Proportion",
    year: 2026,
    description: "See each expense as a share of income.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/proportion",
    thumbnail: "/projects/icons/proportion.svg",
  },
  {
    title: "Flashback Cam: Retro Digicam",
    year: 2026,
    description: "Live retro digicam looks on iPhone.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/flashbackcam",
    thumbnail: "/projects/icons/flashback-cam.png",
  },
  {
    title: "Refill: Home Supplies",
    year: 2026,
    description: "Never forget filters and bulbs.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/refill",
    thumbnail: "/projects/icons/refill.png",
  },
  {
    title: "JLPT Flashcard Quest",
    year: 2026,
    description: "Kanji and vocabulary quiz, N5 to N1.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/flashcardquest",
    thumbnail: "/projects/icons/jlpt-flashcard-quest.png",
  },
  {
    title: "Scanly.mn: Хүнс, гоо сайхан",
    year: 2026,
    description: "Scan a food or beauty barcode and see the score.",
    tools: ["Flutter"],
    url: "https://apps.apple.com/us/app/id6783279944",
    thumbnail: "/projects/icons/scanly.png",
  },
  {
    title: "Progress Clock",
    year: 2023,
    description: "Week, month, and year as progress.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/ProgressClock",
    thumbnail: "/projects/icons/progress-clock.png",
  },
  {
    title: "Metronome Glow",
    year: 2021,
    description: "Keep time with glow, sound, and a light pulse.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/Metronome",
    thumbnail: "/projects/icons/metronome-glow.png",
  },
  {
    title: "Anomalor - Password Manager",
    year: 2020,
    description: "Password generator, vault, and AutoFill.",
    tools: ["Swift", "SwiftUI", "Xcode"],
    url: "/Anomalor",
    thumbnail: "/projects/icons/anomalor.png",
  },
  {
    title: "Cyber Bolt",
    year: 2020,
    description: "Endless-runner arcade game. Set the highest score.",
    tools: ["Unity", "C#"],
    url: "/Cyberbolt",
    thumbnail: "/projects/icons/cyber-bolt.png",
  },
];
