import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the Delta Updates newsroom with tips, corrections, or press inquiries.",
};

export default function ContactPage() {
  return (
    <LegalLayout title="Contact the newsroom" subtitle="We read every message that reaches us.">
      <h2>News tips</h2>
      <p>
        Have a story, an eyewitness account, or a community issue that needs attention? Use the
        &ldquo;Send a news tip&rdquo; button on the homepage, or email{" "}
        <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>. You can submit
        anonymously if you prefer — just say so in your message.
      </p>

      <h2>Corrections and complaints</h2>
      <p>
        If you believe something we published is inaccurate, email{" "}
        <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a> with a link to the
        story and a description of the issue. See our{" "}
        <a href="/corrections">corrections policy</a> for what happens next.
      </p>

      <h2>Privacy and data requests</h2>
      <p>
        For questions about your data, including a request to access or delete it, use the same
        address, <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>. See our{" "}
        <a href="/privacy">privacy policy</a> for details. To stop receiving the newsletter, use
        the <a href="/unsubscribe">unsubscribe page</a>.
      </p>

      <h2>General and press inquiries</h2>
      <p>
        For anything else, including press and partnership inquiries, email{" "}
        <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>.
      </p>

      <h2>Postal address</h2>
      <p>Delta Updates Media Network — Delta State, Nigeria.</p>
    </LegalLayout>
  );
}
