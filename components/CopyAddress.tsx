"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CopyAddress({ address, className }: { address: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard 미지원 환경은 무시 */
    }
  };

  return (
    <Button variant="outline" size="lg" onClick={onCopy} className={className} aria-live="polite">
      {copied ? <Check size={18} strokeWidth={2} /> : <Copy size={18} strokeWidth={2} />}
      {copied ? "복사됨" : "주소 복사"}
    </Button>
  );
}
