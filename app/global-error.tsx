"use client";

import { RecoveryContent } from "@/components/site/recovery-content";
import "./globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en-US">
      <head><title>Page unavailable — channel47</title></head>
      <body><RecoveryContent retry={reset} /></body>
    </html>
  );
}
