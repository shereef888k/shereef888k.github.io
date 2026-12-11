import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useScrollLock, useSmoothScroll } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, Magnetic, ScrollProgressBar } from './motion/MotionSystem';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotionPref();

  useScrollLock(mobileOpen);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 28);

    const probeY = y + window.innerHeight * 0.34;
    let current: string = 'home';
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el && el.offsetTop <= probeY) {
        current = item.id;
      }
    }
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 48) {
      current = 'contact';
    }
    setActive(current);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const navigate = (id: string) => {
    setMobileOpen(false);
    window.setTimeout(() => {
      scrollTo(`#${id}`, { offset: id === 'home' ? 0 : -74 });
    }, mobileOpen ? 60 : 0);
  };

  return (
    <motion.header
      initial={reduced ? undefined : { y: -20, opacity: 0 }}
      animate={reduced ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="fixed inset-x-0 top-0 z-[70]"
    >
      <ScrollProgressBar />

      <div
        className={`gutter transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/[0.08] bg-navy/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-navy/90 via-navy/45 to-transparent'
        }`}
      >
        <div className="container-max flex h-[64px] items-center justify-between gap-3 md:h-[72px]">
          {/* Brand emblem */}
          <motion.button
            type="button"
            whileHover={reduced ? undefined : { scale: 1.02 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            onClick={() => navigate('home')}
            aria-label="Muhammed Shereef K. — Back to top"
            className="group flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-electric/35 bg-surface-2 transition group-hover:border-cyan/60">
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden>
                <path
                  d="M21 9.5C19.2 8 17 7.4 14.8 7.4C11.2 7.4 8.6 9.4 8.6 12.2C8.6 17.8 23.4 15.2 23.4 21.2C23.4 24 20.6 25.6 16.8 25.6C13.8 25.6 11.4 24.6 9.4 22.8"
                  stroke="#4D8DFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="22.5" cy="9.2" r="2" fill="#36D9E8" />
              </svg>
            </span>
            <span className="hidden sm:block">
              <span className="block whitespace-nowrap font-display text-sm font-bold tracking-tight text-ink-text">
                SHEREEF
              </span>
              <span className="hidden whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-muted xl:block">
                AI/ML · FULL-STACK
              </span>
            </span>
          </motion.button>

          {/* Desktop / Large-tablet navigation */}
          <nav
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-surface/75 p-1 backdrop-blur-md lg:flex xl:gap-1"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`group relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors xl:px-3.5 xl:text-xs ${
                    isActive ? 'text-ink-text' : 'text-muted hover:text-ink-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-electric/40 bg-surface-2 shadow-[0_0_16px_rgba(77,141,255,0.18)]"
                    />
                  )}
                  <span className="relative z-10 inline-block transition-transform duration-200 group-hover:-translate-y-px">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Actions & mobile trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <Magnetic>
              <button
                type="button"
                onClick={onOpenResume}
                className="hidden whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/15 bg-surface/85 px-3 py-2 font-mono text-[11px] font-medium text-ink-text transition hover:border-cyan/60 hover:text-cyan sm:inline-flex xl:px-3.5 xl:text-xs"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                Resume
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="hidden whitespace-nowrap rounded-lg bg-electric px-3.5 py-2 text-[11px] font-semibold text-white shadow-[0_0_24px_rgba(77,141,255,0.28)] transition hover:bg-electric/90 md:inline-flex xl:px-4 xl:text-xs"
              >
                Get in Touch
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-surface text-ink-text transition active:scale-95 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="gutter max-h-[calc(100svh-64px)] overflow-y-auto border-b border-white/10 bg-navy/95 pb-8 pt-4 backdrop-blur-xl lg:hidden"
          >
            <div className="container-max flex flex-col gap-1">
              {NAV_ITEMS.map((item, i) => {
                const isActive = active === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={reduced ? undefined : { opacity: 0, x: -12 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.25, ease: EASE }}
                    onClick={() => navigate(item.id)}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-left transition ${
                      isActive ? 'bg-surface-2 text-cyan' : 'text-ink-text hover:bg-surface'
                    }`}
                  >
                    <span className="font-display text-lg font-semibold">{item.label}</span>
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </motion.button>
                );
              })}
              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row">
                <a
                  href={profile.resumePdf}
                  download="Muhammed-Shereef-K-Resume.pdf"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-electric px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-white/15 bg-surface px-4 py-3 text-sm font-medium text-ink-text"
                >
                  Preview CV
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
