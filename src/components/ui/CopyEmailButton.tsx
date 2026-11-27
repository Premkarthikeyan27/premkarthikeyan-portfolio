import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  tone?: 'light' | 'dark';
}

export function CopyEmailButton({
  email,
  className = '',
  tone = 'light',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const toneClasses =
    tone === 'dark'
      ? 'border-ivory/30 bg-[#2E2C29] text-ivory hover:border-burnt hover:text-[#E3864F]'
      : 'border-charcoal/25 bg-ivory text-charcoal hover:border-burnt hover:text-burnt-deep';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 border px-4 py-2 font-sans text-sm font-medium transition-colors ${toneClasses} ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check
            className={`h-3.5 w-3.5 ${tone === 'dark' ? 'text-[#E3864F]' : 'text-burnt'}`}
            aria-hidden="true"
          />
          <span>Email Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
