import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What data Delta Updates collects, why, and how to control it.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" subtitle="Last updated 16 December 2026.">
      <p>
        This policy explains what personal data Delta Updates collects when you use this site, why,
        and the choices you have. It is written to be read, not just published — if anything here
        is unclear, email <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Newsletter sign-up:</strong> the email address you give us, and optionally your
          name and preferred state/region, so we can send the newsletter you asked for.
        </li>
        <li>
          <strong>Comments:</strong> your name, email address, and the text you submit. Your name
          and any location you give are shown publicly under your comment once approved; your
          email address is never published or shown to other readers — only our moderators can see
          it, to contact you if needed.
        </li>
        <li>
          <strong>News tips:</strong> whatever you choose to send us (a headline, description,
          location, and optionally your contact details). You can submit a tip anonymously.
        </li>
        <li>
          <strong>Basic usage data:</strong> which stories are read, liked, and shared, used in
          aggregate to show read counts and a &ldquo;most read&rdquo; list. We do not build
          individual reader profiles from this.
        </li>
      </ul>

      <h2>What we don&rsquo;t do</h2>
      <p>
        We do not sell your personal data. We do not use third-party advertising trackers on this
        site. We do not require an account or login to read, comment, vote in polls, or subscribe.
      </p>

      <h2>Where it&rsquo;s stored</h2>
      <p>
        Data is stored in a managed PostgreSQL database (via Supabase) that only our newsroom&rsquo;s
        authenticated systems can access directly. Uploaded images are stored in Supabase Storage.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          <strong>Unsubscribe</strong> from the newsletter any time via the{" "}
          <a href="/unsubscribe">unsubscribe page</a>, or the link in any newsletter email.
        </li>
        <li>
          <strong>Comments:</strong> email us to request removal of a comment you posted.
        </li>
        <li>
          <strong>Access or deletion:</strong> email{" "}
          <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a> to ask what data we
          hold about you, or to request it be deleted, consistent with Nigeria&rsquo;s Data
          Protection Act, 2023.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        We use a single essential cookie for the newsroom login (editors only); it does nothing
        else and isn&rsquo;t set for ordinary readers. We don&rsquo;t use tracking or advertising
        cookies.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes materially, we&rsquo;ll update the date above and, where
        appropriate, note the change on the site.
      </p>
    </LegalLayout>
  );
}
