import type { Metadata } from "next";
import { pageSocialMetadata } from "../lib/social-metadata";
import { FlashcardGame } from "./flashcard-game";

export const metadata: Metadata = {
  ...pageSocialMetadata({
    title: "JLPT Flashcard Quest",
    description: "Practice Japanese grammar, kanji, and vocabulary for JLPT N5-N1.",
    path: "/learn-japanese",
    image: {
      url: "/learn-japanese/og.png",
      width: 1200,
      height: 630,
      alt: "JLPT Flashcard Quest",
    },
  }),
  title: "JLPT Flashcard Quest",
  icons: {
    icon: "/learn-japanese/icon.png",
    apple: "/learn-japanese/apple-icon.png",
  },
};

export default function LearnJapanesePage() {
  return <FlashcardGame />;
}
