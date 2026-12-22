"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label, done, className = "" }: { value: string; label: string; done: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text stays selectable next to the button
    }
  };
  const Icon = copied ? Check : Copy;
  return (
    <button type="button" onClick={copy} className={className}>
      <Icon aria-hidden size={16} strokeWidth={1.5} />
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
