import type { Metadata } from "next";
import Link from "next/link";
import { githubIssues } from "app/config";

export const metadata: Metadata = {
  title: "Proportion Support",
  description: "Support and FAQ for Proportion.",
};

export default function ProportionSupportPage() {
  return (
    <article className="prose prose-quoteless max-w-none prose-h1:text-2xl prose-h1:font-medium sm:prose-h1:text-3xl prose-h2:mt-8 prose-h2:text-lg">
      <h1>Support</h1>
      <p>Last updated: 10 December 2026</p>
      <p>
        Need help with Proportion? Open a{" "}
        <a href={githubIssues} target="_blank" rel="noopener noreferrer">
          GitHub issue
        </a>
        .
      </p>

      <h2>FAQ</h2>
      <h3>How do I restore purchases?</h3>
      <p>
        In the app, tap Restore Purchases while signed in to the App Store
        with the same Apple ID you used to buy Pro. Purchases are processed by
        Apple and follow that Apple ID.
      </p>
      <h3>How do I cancel a subscription?</h3>
      <p>
        Pro Monthly ($0.99) and Pro Yearly ($4.99) renew unless you cancel at
        least 24 hours before the period ends. Open your Apple ID subscription
        settings, select Proportion, and cancel. Deleting the app does not
        cancel the subscription. Pro Lifetime ($9.99) is a one-time purchase
        and does not renew.
      </p>
      <h3>Where is my budget stored?</h3>
      <p>
        Income, expenses, and settings stay on your iPhone with SwiftData.
        Proportion does not link a bank, create an account, or sign you in.
        There is no analytics, and the app does not ask for permissions.
        Deleting the app removes that data from the device. I cannot see it
        or restore it for you.
      </p>
      <h3>What is free, and what is Pro?</h3>
      <p>
        Free includes your income, up to 10 expenses, the treemap, the
        allocation ring, and basic insights. Pro adds unlimited expenses, the
        work-time and 10-year insights, and extra color themes.
      </p>

      <p>
        See also: <Link href="/proportion/privacy">Privacy Policy</Link>,{" "}
        <Link href="/proportion/terms">Terms</Link>.
      </p>
    </article>
  );
}
