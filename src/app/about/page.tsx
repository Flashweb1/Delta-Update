import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "About",
  description: "What Delta Updates covers, how we work, and why we started in Delta State.",
};

export default function AboutPage() {
  return (
    <LegalLayout title="About Delta Updates" subtitle="Independent local journalism, rooted in Delta State.">
      <p>
        Delta Updates is a local news desk founded in Delta State, Nigeria, covering the stories
        that affect daily life in our towns and cities: government and policy, business and the
        local economy, security, infrastructure, culture, and sport. We built the site to go
        nationwide over time, with Delta State as our starting point and editorial home base.
      </p>

      <h2>What we cover</h2>
      <p>
        Our reporting focuses on verifiable, locally relevant news: government decisions that
        affect residents, business and infrastructure developments, community safety, and the
        cultural life of the communities we serve. We aim to explain why a story matters locally,
        not just report that it happened.
      </p>

      <h2>How stories get published</h2>
      <p>
        Every story on this site is reviewed by our editorial desk before publication. We correct
        errors transparently — see our{" "}
        <a href="/corrections">corrections policy</a> — and we welcome tips from readers through
        the &ldquo;Send a news tip&rdquo; feature on every page, which goes directly to our
        editorial inbox for review.
      </p>

      <h2>Funding and independence</h2>
      <p>
        Delta Updates is editorially independent. Our coverage decisions are made by our newsroom,
        not by advertisers, sponsors, or any government or political office.
      </p>

      <h2>Get in touch</h2>
      <p>
        Questions about a story, a correction request, or a press inquiry? See our{" "}
        <a href="/contact">contact page</a>, or reach the newsroom directly at{" "}
        <a href="mailto:newsroom@deltaupdates.ng">newsroom@deltaupdates.ng</a>.
      </p>
    </LegalLayout>
  );
}
