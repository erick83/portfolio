import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
}

export default function CopyEmailButton({ email, label, copiedLabel }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2.5 border px-4 py-3 min-h-[46px] font-mono text-[12px] tracking-[0.03em] transition-all duration-200 ease-in-out cursor-pointer ${
        copied
          ? 'border-signal-fill bg-signal-fill text-white'
          : 'border-ink bg-paper-light text-ink hover:bg-ink hover:text-paper'
      }`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 shrink-0" strokeWidth={1.75} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
