import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyCommandProps {
  command: string;
  label?: string;
  className?: string;
}

export function CopyCommand({ command, label, className }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1800);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(command);
        markCopied();
        return;
      }
    } catch {
      // Fall through to legacy textarea fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = command;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) markCopied();
    } catch {
      // Ignore silently if clipboard is completely blocked
    }
  };

  return (
    <div className={className ? `copy-cmd ${className}` : 'copy-cmd'}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          minWidth: 0,
          flex: 1
        }}
      >
        {label && (
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              flexShrink: 0
            }}
          >
            {label}
          </span>
        )}
        <code
          className="mono"
          style={{
            fontSize: '0.84rem',
            color: 'var(--text-primary)',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            minWidth: 0
          }}
        >
          {command}
        </code>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="btn btn-ghost"
        aria-label={copied ? `${label ?? command} copied` : `Copy ${label ?? command}`}
        style={{
          minHeight: 34,
          padding: '0.35rem 0.7rem',
          fontSize: '0.8rem',
          flexShrink: 0,
          gap: '0.35rem'
        }}
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>

      <span className="sr-only" aria-live="polite" role="status">
        {copied ? `Copied ${command} to clipboard.` : ''}
      </span>
    </div>
  );
}
