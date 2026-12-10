import type { Metadata } from "next";
import Link from "next/link";
import { githubIssues } from "app/config";

export const metadata: Metadata = {
  title: "Proportion Privacy Policy",
  description:
    "Proportion privacy policy. Income and expenses stay on the device. No analytics, no account, no permissions.",
};

export default function ProportionPrivacyPage() {
  return (
    <article className="prose prose-quoteless max-w-none prose-h1:text-2xl prose-h1:font-medium sm:prose-h1:text-3xl prose-h2:mt-8 prose-h2:text-lg">
      <h1>Privacy Policy</h1>
      <p>Effective date: 10 December 2026</p>
      <p>
        Proportion is an iPhone budget app published by Usukhbayar Batbayar.
        This policy explains what the app does with information on your device.
      </p>

      <h2>What I do not collect</h2>
      <p>
        Proportion does not collect any data. There is no account, no sign-in,
        no analytics, no advertising, no crash reporting, and no third-party
        SDKs. Nothing you enter is sent to me or to anyone else. The app does
        not track you, and it does not request any device permissions.
      </p>

      <h2>What stays on your device</h2>
      <p>
        Income, expenses, and settings are stored on your device with
        SwiftData. There is no bank linking and no daily log that leaves the
        phone. Deleting the app removes that data from the device. I cannot
        see it.
      </p>

      <h2>Purchases</h2>
      <p>
        Optional Proportion Pro is sold through Apple In-App Purchase: $0.99
        per month, $4.99 per year, or $9.99 lifetime. Apple processes payment,
        receipts, restore, and cancellation under Apple&apos;s privacy policy.
        I do not receive your payment details.
      </p>

      <h2>Children</h2>
      <p>
        Proportion does not collect personal information from anyone, including
        children.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, I will post the updated text on this page with
        a new effective date.
      </p>

      <h2>Contact</h2>
      <p>
        Need help with Proportion? Open a{" "}
        <a href={githubIssues} target="_blank" rel="noopener noreferrer">
          GitHub issue
        </a>
        . Related: <Link href="/proportion/terms">Terms</Link>,{" "}
        <Link href="/proportion/support">Support</Link>.
      </p>
    </article>
  );
}
