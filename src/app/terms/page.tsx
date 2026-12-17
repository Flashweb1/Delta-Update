import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply to using the Delta Updates website.",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Use" subtitle="Last updated 16 December 2026.">
      <p>
        By using deltaupdate.com.ng, you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t
        use the site.
      </p>

      <h2>Using the site</h2>
      <p>
        You may read, share, and link to our stories freely. Reproducing a story in full on another
        publication requires our written permission — email{" "}
        <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>.
      </p>

      <h2>Comments and tips</h2>
      <p>
        When you comment or submit a tip, you confirm the information you provide is accurate to
        your knowledge and that you have the right to share it. We moderate comments before they
        appear publicly and may decline or remove any comment that is abusive, defamatory,
        off-topic, spam, or otherwise violates these terms. Submitting a news tip does not guarantee
        we will publish a story based on it.
      </p>

      <h2>Accuracy</h2>
      <p>
        We work to report accurately, but news coverage can change as facts develop. If you spot an
        error, please tell us — see our <a href="/corrections">corrections policy</a>.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided &ldquo;as is&rdquo;. We don&rsquo;t guarantee it will always be
        available, error-free, or uninterrupted.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time; continued use of the site means you accept the current version.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>.
      </p>
    </LegalLayout>
  );
}
