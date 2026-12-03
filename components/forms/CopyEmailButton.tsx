"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-navy-900/20 bg-surface-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
    >
      {copied ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-whatsapp" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5 text-gold-600" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
