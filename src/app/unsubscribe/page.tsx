import type { Metadata } from "next";
import { Suspense } from "react";
import LegalLayout from "@/components/LegalLayout";
import UnsubscribeForm from "./UnsubscribeForm";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Stop receiving the Delta Updates newsletter.",
};

export default function UnsubscribePage() {
  return (
    <LegalLayout
      title="Unsubscribe from the newsletter"
      subtitle="One click, no login required. This only affects newsletter emails — it doesn't delete your account, because the site doesn't have accounts."
    >
      <Suspense>
        <UnsubscribeForm />
      </Suspense>
    </LegalLayout>
  );
}
