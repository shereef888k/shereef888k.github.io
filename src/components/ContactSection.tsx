import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Download, ExternalLink, FileText, Globe, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { GitHubIcon, LinkedInIcon } from './graphics/VisualAssets';
import { EASE, Magnetic, SectionHeader } from './motion/MotionSystem';

export default function ContactSection({ onOpenResume }: { onOpenResume: () => void }) {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotionPref();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socialCards = [
    {
      key: 'linkedin',
      title: 'LinkedIn',
      subtitle: 'muhammed-shereef-k',
      href: profile.links.linkedin,
      icon: LinkedInIcon,
      accent: 'text-electric hover:border-electric/60',
    },
    {
      key: 'github',
      title: 'GitHub',
      subtitle: 'github.com/shereef888k',
      href: profile.links.github,
      icon: GitHubIcon,
      accent: 'text-cyan hover:border-cyan/60',
    },
    {
      key: 'portfolio',
      title: 'Portfolio URL',
      subtitle: 'shereef888k.github.io',
      href: profile.links.portfolio,
      icon: Globe,
      accent: 'text-electric hover:border-electric/60',
    },
  ];

  return (
    <section id="contact" className="relative overflow-x-clip bg-surface pt-16 pb-12 sm:pt-24 lg:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[min(95vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(77,141,255,0.16),transparent)] blur-2xl"
      />

      <div className="gutter relative z-10">
        <div className="container-max">
          <SectionHeader
            index="07"
            kicker="Get in Touch"
            title="Let’s build intelligent systems together."
            aside={<p className="text-sm leading-relaxed text-muted">{profile.availabilityDetail}</p>}
          />

          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            {/* Direct Email & Resume Panel */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-navy p-5 sm:p-8"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Direct Contact</p>
                <h3 className="mt-3 break-all font-display text-[clamp(1.1rem,3.6vw,1.875rem)] font-bold text-ink-text min-[420px]:break-normal">
                  {profile.email}
                </h3>
                <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-ink-text transition hover:text-cyan"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-cyan" />
                    {profile.phone}
                  </a>
                  <span aria-hidden>·</span>
                  <span>{profile.location}</span>
                  <span aria-hidden>·</span>
                  <span className="text-cyan">Preferred: {profile.preferredLocation}</span>
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
                <Magnetic>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent('Opportunity for Muhammed Shereef K.')}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric/90 sm:min-h-12 sm:py-3"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    Send Email
                  </a>
                </Magnetic>

                <Magnetic>
                  <button
                    type="button"
                    data-cursor="copy"
                    onClick={copyEmail}
                    aria-live="polite"
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-medium transition sm:min-h-12 sm:px-5 sm:py-3 ${
                      copied
                        ? 'border-cyan bg-cyan/15 text-cyan shadow-[0_0_24px_rgba(54,217,232,0.22)]'
                        : 'border-white/15 bg-surface text-ink-text hover:border-cyan/60 hover:text-cyan'
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={reduced ? undefined : { scale: 0.6, opacity: 0 }}
                          animate={reduced ? undefined : { scale: 1, opacity: 1 }}
                          exit={reduced ? undefined : { scale: 0.6, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Check className="h-4 w-4 text-cyan" />
                          Email Copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={reduced ? undefined : { scale: 0.8, opacity: 0 }}
                          animate={reduced ? undefined : { scale: 1, opacity: 1 }}
                          exit={reduced ? undefined : { scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          Copy Email
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </Magnetic>

                <Magnetic>
                  <a
                    href={profile.resumePdf}
                    download="Muhammed-Shereef-K-Resume.pdf"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-cyan/35 bg-cyan/10 px-4 py-2.5 font-mono text-xs font-medium text-cyan transition hover:bg-cyan/20 sm:min-h-12 sm:px-5 sm:py-3"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Download Resume
                  </a>
                </Magnetic>
              </div>
            </motion.div>

            {/* Social & Links Grid */}
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 min-[520px]:grid-cols-2">
              {socialCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={card.key}
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="open"
                    initial={reduced ? undefined : { opacity: 0, y: 16 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: 0.05 + i * 0.06, ease: EASE }}
                    whileHover={reduced ? undefined : { y: -3 }}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    className={`group flex min-w-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-navy p-5 transition ${card.accent}`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                      <ExternalLink className="h-4 w-4 text-dim transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-text" />
                    </div>
                    <div className="mt-6 min-w-0">
                      <p className="font-display text-lg font-bold text-ink-text">{card.title}</p>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-muted">{card.subtitle}</p>
                    </div>
                  </motion.a>
                );
              })}

              <motion.button
                type="button"
                onClick={onOpenResume}
                initial={reduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.23, ease: EASE }}
                whileHover={reduced ? undefined : { y: -3 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                className="group flex min-w-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-navy p-5 text-left transition hover:border-cyan/60"
              >
                <div className="flex items-center justify-between text-cyan">
                  <FileText className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                  <ExternalLink className="h-4 w-4 text-dim transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-text" />
                </div>
                <div className="mt-6 min-w-0">
                  <p className="font-display text-lg font-bold text-ink-text">Interactive CV</p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted">Preview Resume PDF</p>
                </div>
              </motion.button>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-muted sm:mt-16">
            <p className="font-mono leading-relaxed">
              © {new Date().getFullYear()} {profile.fullName} · Built with React, TypeScript, Tailwind CSS, GSAP &amp; Framer Motion.
            </p>
            <button
              type="button"
              onClick={() => scrollTo('#home', { offset: 0 })}
              className="group inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-ink-text transition hover:text-cyan"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
}
