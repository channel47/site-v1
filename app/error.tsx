"use client";

import { RecoveryContent } from "@/components/site/recovery-content";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="st-page"><RecoveryContent retry={reset} /></div>;
}
