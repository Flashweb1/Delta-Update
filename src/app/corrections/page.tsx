import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Corrections Policy",
  description: "How Delta Updates handles corrections to published stories.",
};

export default function CorrectionsPage() {
  return (
    <LegalLayout title="Corrections Policy" subtitle="We'd rather be corrected than wrong.">
      <p>
        Accuracy is the foundation of what we do. When we get something wrong, we fix it and say so
        — we don&rsquo;t quietly edit a story and hope no one noticed.
      </p>

      <h2>How to report an error</h2>
      <p>
        Email <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a> with a link to
        the story and a clear description of what&rsquo;s wrong, ideally with a source we can check
        against. We review every correction request.
      </p>

      <h2>What happens next</h2>
      <ul>
        <li>
          <strong>Factual errors</strong> (a wrong name, date, figure, or quote) are corrected in the
          story as soon as we&rsquo;ve verified the fix.
        </li>
        <li>
          <strong>Significant errors</strong> that change the substance of a story are corrected and
          noted at the bottom of the article, with the date of the correction.
        </li>
        <li>
          <strong>Minor wording or typo fixes</strong> are made without a public note.
        </li>
      </ul>

      <h2>What we don&rsquo;t do</h2>
      <p>
        We don&rsquo;t remove accurate, published stories because someone asks us to. Requests to
        remove a comment you personally posted are handled on a case-by-case basis — email us.
      </p>
    </LegalLayout>
  );
}
