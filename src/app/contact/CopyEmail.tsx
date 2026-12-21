'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Select the address to copy it manually.');
    }
  }
  return (
    <div className="relative">
      <button
        onClick={copy}
        className="grid size-11 place-items-center hover:text-accentneongreen"
        title="Copy email address"
        aria-label="Copy email address"
      >
        {status === 'Copied' ? <Check size={19} /> : <Copy size={18} />}
      </button>
      <span
        role="status"
        className="absolute bottom-full right-0 z-10 w-max max-w-52 bg-surface px-3 py-2 text-sm shadow-lg empty:hidden"
      >
        {status}
      </span>
    </div>
  );
}
