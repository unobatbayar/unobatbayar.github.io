import type { Metadata } from "next";
import Link from "next/link";
import { githubIssues } from "app/config";

export const metadata: Metadata = {
  title: "Proportion Terms",
  description:
    "Terms for Proportion, including Pro subscriptions, the lifetime purchase, and the financial-advice disclaimer.",
};

export default function ProportionTermsPage() {
  return (
    <article className="prose prose-quoteless max-w-none prose-h1:text-2xl prose-h1:font-medium sm:prose-h1:text-3xl prose-h2:mt-8 prose-h2:text-lg">
      <h1>Terms</h1>
      <p>Effective date: 10 December 2026</p>
      <p>
        These terms apply when you download or use Proportion, an iPhone app
        published by Usukhbayar Batbayar. If you do not agree, do not use the
        app.
      </p>
      <p>
        The app is licensed, not sold, under{" "}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Apple&apos;s Licensed Application End User License Agreement
        </a>{" "}
        (the Standard EULA). These terms cover how Proportion works and how
        Pro purchases work. If they conflict with the Standard EULA on a point
        the Standard EULA controls, the Standard EULA applies.
      </p>

      <h2>License</h2>
      <p>
        You get a personal, non-exclusive, non-transferable license to use
        Proportion on Apple devices you own or control, under the Standard
        EULA and Apple&apos;s App Store terms. The app, the name Proportion,
        and the related intellectual property remain mine. You may not copy,
        reverse engineer, redistribute, sublicense, or sell the app, or
        present it as your own product.
      </p>

      <h2>The app</h2>
      <p>
        Proportion shows the income and expenses you enter as a treemap and an
        allocation ring. The free app includes income, up to 10 expenses, the
        treemap, the ring, and basic insights. It runs on iPhone with iOS 17
        or later. There is no account and no bank connection.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Proportion is a personal view of numbers you type in. It is not
        financial, tax, investment, or legal advice, and it is not a
        budgeting service. Daily, yearly, and 10-year figures, work time, and
        comparisons are calculations from those numbers. They are not a
        forecast, a guarantee, or a recommendation about what you should spend
        or save.
      </p>

      <h2>Proportion Pro</h2>
      <p>
        Proportion Pro is optional and sold through Apple In-App Purchase.
        Apple processes payment. I do not receive your card or payment
        details. Pro unlocks unlimited expenses, work-time and 10-year
        insights, and extra color themes.
      </p>
      <ul>
        <li>
          <strong>Pro Monthly.</strong> Auto-renewable subscription at $0.99
          per month.
        </li>
        <li>
          <strong>Pro Yearly.</strong> Auto-renewable subscription at $4.99
          per year.
        </li>
        <li>
          <strong>Pro Lifetime.</strong> One-time purchase at $9.99. It does
          not renew.
        </li>
      </ul>
      <p>
        The price you pay is the price shown in the app and on the App Store
        for your region. Prices can differ by country.
      </p>

      <h2>Subscriptions</h2>
      <p>Pro Monthly and Pro Yearly renew automatically.</p>
      <ul>
        <li>
          Payment is charged to your Apple ID at confirmation of purchase.
        </li>
        <li>
          A subscription renews unless you cancel at least 24 hours before the
          end of the current period.
        </li>
        <li>
          Your account is charged for renewal within 24 hours before the
          current period ends.
        </li>
        <li>
          Manage or cancel the subscription in your Apple ID account settings.
          Deleting the app does not cancel it.
        </li>
        <li>
          Restore Purchases in the app recovers Pro on a device signed in with
          the same Apple ID.
        </li>
        <li>Refunds are handled by Apple.</li>
      </ul>

      <h2>Your data</h2>
      <p>
        Income, expenses, and settings are stored on your device. I cannot
        recover them if you delete the app or lose the device.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The app is provided as is and as available. To the extent the law
        allows, I disclaim implied warranties, including merchantability,
        fitness for a particular purpose, and non-infringement. I do not
        promise that the app will be uninterrupted, complete, or error-free.
      </p>
      <p>
        To the extent the law allows, I am not liable for indirect,
        incidental, special, or consequential damages, including decisions you
        make about spending or saving, except where liability cannot be
        excluded. If liability cannot be excluded, it is limited to the amount
        you paid for Proportion Pro in the 12 months before the claim, or zero
        if you paid nothing, except where the law does not allow that limit.
      </p>

      <h2>Changes</h2>
      <p>
        I may update these terms by posting a new version on this page. The
        effective date at the top is the date the current version took effect.
      </p>

      <h2>Contact</h2>
      <p>
        Need help with Proportion? Open a{" "}
        <a href={githubIssues} target="_blank" rel="noopener noreferrer">
          GitHub issue
        </a>
        . Related: <Link href="/proportion/privacy">Privacy Policy</Link>,{" "}
        <Link href="/proportion/support">Support</Link>.
      </p>
    </article>
  );
}
