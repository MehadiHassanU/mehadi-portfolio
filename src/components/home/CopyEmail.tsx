"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copy-email action with a polite live-region confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${email}`}
        className="inline-flex items-center gap-1.5 border border-charcoal px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Email address ${email} copied to clipboard` : ""}
      </span>
    </span>
  );
}
