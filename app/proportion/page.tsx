import type { Metadata } from "next";
import { landingSocialMetadata } from "../lib/social-metadata";
import { ProportionContent } from "./content";

export const metadata: Metadata = landingSocialMetadata({
  title: "Proportion",
  description:
    "Proportion is a minimal budget app for iPhone. See each expense as a share of your income. No bank, no account.",
  path: "/proportion",
  image: {
    url: "/proportion/icon.svg",
    width: 512,
    height: 512,
    alt: "Proportion",
  },
});

export default function Proportion() {
  return <ProportionContent />;
}
