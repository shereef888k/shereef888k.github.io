import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './motion/MotionSystem';

export default function PdfViewerModal({
  title,
  url,
  onClose,
}: {
  title: string;
  url: string;
  onClose: () => void;
}) {
  useScrollLock(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isSmall = useMedia('(max-width: 767px)');

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const fileName = url.split('/').pop() || 'document.pdf';

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex flex-col bg-navy/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-surface/90">
        <p className="truncate font-display text-base font-semibold text-ink-text sm:text-lg">{title}</p>
        <div className="flex items-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-navy px-3 py-2 font-mono text-xs text-ink-text transition hover:border-cyan/60"
          >
            Open
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={url}
            download={fileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-electric px-3.5 py-2 font-mono text-xs font-semibold text-white transition hover:bg-electric/90"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-navy text-ink-text transition hover:border-cyan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="gutter flex-1 py-4 sm:py-6"
      >
        <div className="container-max h-full">
          {isSmall ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-surface p-6 text-center">
              <p className="font-display text-lg font-bold text-ink-text">{title}</p>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Mobile browsers render PDF files best in a dedicated viewer tab or via direct download.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white"
                >
                  Open PDF
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={url}
                  download={fileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-navy px-5 py-3 text-sm font-semibold text-ink-text"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            </div>
          ) : (
            <iframe
              title={title}
              src={`${url}#view=FitH`}
              className="h-full w-full rounded-xl border border-white/10 bg-white"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
