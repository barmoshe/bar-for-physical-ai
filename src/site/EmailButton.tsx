"use client";

import { useState } from "react";

/** A mailto link that also copies the address, since mailto does nothing without a mail app. */
export default function EmailButton({ href, email, className, children }: { href: string; email: string; className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      className={className}
      href={href}
      onClick={() => {
        navigator.clipboard?.writeText(email).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2200);
        }, () => {});
      }}
    >
      {copied ? "Address copied" : children}
    </a>
  );
}
