import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, FileCheck2, GraduationCap, ShieldCheck, X } from 'lucide-react';
import {
  certifications,
  education,
  leadershipHighlights,
  nssAward,
  type Certification,
} from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeader, TiltCard } from './motion/MotionSystem';

type CertCategory = 'Resume Highlights' | 'All' | Certification['category'];

const CERT_TABS: CertCategory[] = [
  'Resume Highlights',
  'All',
  'Microsoft',
  'Internships',
  'AI & ML',
  'Robotics & IoT',
  'Core Tech',
];

export default function CredentialsSection({
  onPreviewPdf,
}: {
  onPreviewPdf: (title: string, url: string) => void;
}) {
  const [certTab, setCertTab] = useState<CertCategory>('Resume Highlights');
  const [photoModal, setPhotoModal] = useState<{ src: string; alt: string } | null>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (!photoModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photoModal]);

  const visibleCerts =
    certTab === 'All'
      ? certifications
      : certTab === 'Resume Highlights'
        ? certifications.filter((c) => c.featured)
        : certifications.filter((c) => c.category === certTab);

  return (
    <>
      {/* Strategic Light Editorial Section: Education & University NSS Achievement */}
      <section id="education" className="relative overflow-x-clip bg-light-bg py-16 text-light-ink sm:py-24 lg:py-28">
        <div aria-hidden className="bg-tech-grid-light pointer-events-none absolute inset-0" />

        <div className="gutter relative z-10">
          <div className="container-max">
            <SectionHeader
              index="05"
              kicker="Education & Recognition"
              title="Academic Foundation & Leadership Honors"
              theme="light"
              aside={
                <p className="text-sm leading-relaxed text-light-muted">
                  BCA specialization in Artificial Intelligence, Machine Learning, Robotics &amp; IoT, paired with university-level community leadership.
                </p>
              }
            />

            {/* Education Card */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-10 grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-2xl border border-light-border bg-light-surface p-5 shadow-[0_18px_45px_rgba(8,11,20,0.06)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,360px)] sm:p-8"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF2FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {education.period}
                  </span>
                  <span className="rounded-full border border-light-border px-3 py-1 font-mono text-[11px] font-medium text-light-muted">
                    {education.collaboration}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-light-ink sm:text-3xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base font-semibold text-[#1D4ED8]">{education.institution}</p>
                <p className="mt-0.5 font-mono text-xs text-light-muted">{education.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-light-muted sm:text-[15px]">
                  {education.summary}
                </p>

                <div className="mt-5">
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-light-muted">
                    Specialisations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {education.specializations.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-lg border border-light-border bg-light-bg px-3 py-1.5 font-mono text-xs font-medium text-light-ink transition hover:border-[#4D8DFF]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPhotoModal({
                    src: education.photo,
                    alt: 'Muhammed Shereef K. receiving BCA degree at Yenepoya University Convocation 2026',
                  })
                }
                className="group relative overflow-hidden rounded-xl border border-light-border bg-slate-100 text-left transition hover:border-[#4D8DFF]"
              >
                <picture>
                  <source srcSet={education.photoWebp} type="image/webp" />
                  <img
                    src={education.photo}
                    alt="BCA Convocation at Yenepoya University"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3.2] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </picture>
                <div className="flex items-center justify-between bg-light-surface px-3.5 py-2.5 font-mono text-[11px] text-light-muted">
                  <span>Convocation 2026 · Stage Ceremony</span>
                  <span className="text-[#1D4ED8] transition-transform duration-200 group-hover:translate-x-0.5">
                    Expand ↗
                  </span>
                </div>
              </button>
            </motion.div>

            {/* Highlighted Achievement: University NSS Best Volunteer Award 2025-26 */}
            <motion.div
              id="achievements"
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="rounded-2xl border border-[#CBD5E1] bg-navy p-5 text-ink-text shadow-[0_24px_60px_rgba(8,11,20,0.16)] sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/10 px-3.5 py-1 font-mono text-xs font-semibold text-cyan">
                  <Award className="h-4 w-4 shrink-0" />
                  Featured University Honor · 2025–26
                </span>
                <span className="font-mono text-xs text-muted">{nssAward.institution}</span>
              </div>

              <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold text-ink-text sm:text-4xl">
                    {nssAward.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-electric sm:text-sm">{nssAward.presenter}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">{nssAward.summary}</p>
                  <blockquote className="mt-5 rounded-xl border-l-2 border-cyan bg-surface p-4 text-xs italic leading-relaxed text-ink-text/90 sm:text-sm">
                    &ldquo;{nssAward.quote}&rdquo;
                  </blockquote>
                </div>

                {/* 4 Verified Ceremony Photos */}
                <div className="grid grid-cols-2 gap-3">
                  {nssAward.photos.map((photo, pIdx) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      aria-label={`Inspect ceremony photo: ${photo.alt}`}
                      initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                      whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: pIdx * 0.06, ease: EASE }}
                      onClick={() => setPhotoModal(photo)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-surface transition hover:border-cyan/60"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-navy/35 opacity-0 transition group-hover:opacity-100" />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Additional Leadership Highlights */}
              <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {leadershipHighlights.map((item, lIdx) => (
                  <motion.div
                    key={item.title}
                    initial={reduced ? undefined : { opacity: 0, y: 12 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: lIdx * 0.05, ease: EASE }}
                    className="rounded-xl border border-white/[0.07] bg-surface/80 p-4 transition hover:border-electric/40"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan">
                      {item.period}
                    </span>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-ink-text">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dark Certification Gallery Section */}
      <section id="certifications" className="relative overflow-x-clip bg-navy py-16 sm:py-24 lg:py-28">
        <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="gutter relative z-10">
          <div className="container-max">
            <SectionHeader
              index="06"
              kicker="Verified Credentials"
              title="Certifications & Technical Accreditations"
              aside={
                <p className="text-sm leading-relaxed text-muted">
                  5 Microsoft Fundamentals certifications, internship credentials, and {certifications.length} verified PDF certificates. Click any card to preview or open the official document.
                </p>
              }
            />

            {/* Mobile-friendly scrollable category filters with animated active pill */}
            <div
              className="no-scrollbar -mx-[var(--gutter)] mb-9 flex flex-nowrap gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
              role="tablist"
              aria-label="Certificate categories"
            >
              {CERT_TABS.map((tab) => {
                const count =
                  tab === 'All'
                    ? certifications.length
                    : tab === 'Resume Highlights'
                      ? certifications.filter((c) => c.featured).length
                      : certifications.filter((c) => c.category === tab).length;
                const active = certTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertTab(tab)}
                    className={`relative min-h-[40px] shrink-0 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                      active
                        ? 'border-electric text-ink-text shadow-[0_0_18px_rgba(77,141,255,0.2)]'
                        : 'border-white/10 bg-surface text-muted hover:border-white/25 hover:text-ink-text'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-electric/15"
                      />
                    )}
                    <span className="relative z-10">
                      {tab} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3D Hover Tilt Certificate Cards */}
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 min-[600px]:grid-cols-2 lg:grid-cols-3">
              {visibleCerts.map((cert, idx) => {
                const isMicrosoft = cert.category === 'Microsoft';
                return (
                  <motion.div
                    key={cert.id}
                    initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.42, delay: Math.min(idx, 8) * 0.035, ease: EASE }}
                    className="min-w-0"
                  >
                    <TiltCard max={5} lift={-4} className="group h-full rounded-2xl">
                      <article
                        className={`flex h-full min-w-0 flex-col justify-between rounded-2xl border bg-surface p-5 transition duration-300 ${
                          isMicrosoft
                            ? 'border-electric/35 hover:border-cyan/70 hover:shadow-[0_18px_45px_rgba(77,141,255,0.14)]'
                            : 'border-white/[0.08] hover:border-electric/50 hover:shadow-[0_18px_45px_rgba(8,11,20,0.5)]'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                                isMicrosoft ? 'bg-electric/15 text-electric' : 'bg-surface-2 text-cyan'
                              }`}
                            >
                              {isMicrosoft ? (
                                <ShieldCheck className="h-3.5 w-3.5" />
                              ) : (
                                <FileCheck2 className="h-3.5 w-3.5" />
                              )}
                              {cert.issuer}
                            </span>
                            <span className="font-mono text-[11px] text-dim">{cert.date}</span>
                          </div>

                          <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink-text transition-colors group-hover:text-white">
                            {cert.name}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-muted">{cert.description}</p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
                          <motion.button
                            type="button"
                            whileTap={reduced ? undefined : { scale: 0.97 }}
                            onClick={() => onPreviewPdf(cert.name, cert.link)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-cyan transition hover:underline"
                          >
                            Preview Certificate
                          </motion.button>
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${cert.name} PDF in new tab`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/10 bg-navy px-2.5 py-1.5 font-mono text-[11px] text-muted transition hover:border-white/30 hover:text-ink-text active:scale-95"
                          >
                            PDF
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {photoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoModal(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy"
            >
              <img src={photoModal.src} alt={photoModal.alt} className="max-h-[85vh] w-auto object-contain" />
              <button
                type="button"
                aria-label="Close enlarged photograph"
                onClick={() => setPhotoModal(null)}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-ink-text hover:bg-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
