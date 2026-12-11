import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, GraduationCap, HeartPulse, Layers, Sparkles, X } from 'lucide-react';
import { education, experiences, profile } from '../data/portfolio';
import { EASE, SectionHeader, TiltCard } from './motion/MotionSystem';

const INTEREST_ICONS = [Cpu, HeartPulse, Layers, Sparkles];

const JOURNEY_STEPS = [
  {
    year: 'Jul 2023 – 2024',
    title: 'Foundations in CS & AI',
    detail: 'Started BCA (AI, ML, Robotics & IoT) at Yenepoya University, Mangaluru; built Python, Java, SQL, and web foundations.',
  },
  {
    year: '2025',
    title: 'Community Web & Robotics',
    detail: 'Developed Blood Support System and started sensor-driven robotics & IoT prototyping.',
  },
  {
    year: '2026',
    title: 'AI Internships & Healthcare AI',
    detail: 'Graduated May 2026; completed internships at QTest Solutions (Mar–May) & ShikshaVertex (May–Oct) and launched Healthcare AI apps.',
  },
];

export default function AboutSection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="about" className="relative overflow-hidden bg-light-bg py-20 text-light-ink sm:py-28">
      <div aria-hidden className="bg-tech-grid-light pointer-events-none absolute inset-0" />

      <div className="gutter relative z-10">
        <div className="container-max">
          <SectionHeader
            index="01"
            kicker="Biography & Engineering Philosophy"
            title="Bridging AI models, clinical context & clean software."
            theme="light"
            aside={
              <p className="text-sm leading-relaxed text-light-muted">
                Grounded in computer applications, applied machine learning, and live deployment across healthcare and embedded systems.
              </p>
            }
          />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.84fr)_1.16fr] lg:items-start lg:gap-14">
            {/* Editorial Visual Column */}
            <div className="space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <TiltCard max={3.5} glare={false} className="rounded-2xl">
                  <div className="overflow-hidden rounded-2xl border border-light-border bg-light-surface p-3 shadow-[0_18px_48px_rgba(8,11,20,0.08)]">
                    <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-slate-900">
                      <img
                        src={profile.portrait.src}
                        srcSet={profile.portrait.srcSet}
                        sizes="(max-width: 1024px) 90vw, 420px"
                        alt={profile.portrait.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex items-center justify-between px-2 pt-3 pb-1">
                      <div>
                        <p className="font-display text-base font-bold text-light-ink">{profile.fullName}</p>
                        <p className="font-mono text-[11px] text-light-muted">{profile.location}</p>
                      </div>
                      <span className="rounded-md bg-[#EBF2FF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        BCA · 2026
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>

              {/* Convocation Thumbnail Card */}
              <motion.button
                type="button"
                onClick={() => setLightbox(education.photo)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="group flex w-full items-center gap-4 rounded-2xl border border-light-border bg-light-surface p-3 text-left shadow-sm transition hover:border-[#4D8DFF]"
              >
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <picture>
                    <source srcSet={education.photoWebp} type="image/webp" />
                    <img
                      src={education.photo}
                      alt="Convocation stage moment at Yenepoya University"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </picture>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Convocation 2026
                  </span>
                  <p className="mt-0.5 truncate text-sm font-semibold text-light-ink">{education.institution}</p>
                  <p className="text-xs text-light-muted">{education.collaboration} · View photo</p>
                </div>
              </motion.button>
            </div>

            {/* Editorial Narrative Column */}
            <div className="space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE }}
                className="space-y-4"
              >
                {profile.bioParagraphs.map((paragraph, i) => (
                  <p key={i} className="text-base leading-[1.78] text-[#1E293B] sm:text-[17px]">
                    {paragraph}
                  </p>
                ))}
              </motion.div>

              {/* Recruiter Snapshot Strip */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-light-border bg-light-surface p-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-muted">
                    Degree &amp; University
                  </p>
                  <p className="mt-1 text-sm font-semibold text-light-ink">BCA (AI, ML, Robotics &amp; IoT) · Yenepoya</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-muted">
                    Experience
                  </p>
                  <p className="mt-1 text-sm font-semibold text-light-ink">ShikshaVertex &amp; QTest Solutions</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-muted">
                    Availability &amp; Visa
                  </p>
                  <p className="mt-1 text-sm font-semibold text-light-ink">Immediately Available · UAE Visit Visa</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-muted">
                    Languages
                  </p>
                  <p className="mt-1 text-sm font-semibold text-light-ink">{profile.languages.join(', ')}</p>
                </div>
              </div>

              {/* Problem-solving approach */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
                className="rounded-2xl border border-light-border bg-light-surface p-6 shadow-sm"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D4ED8]">
                  Approach to Problem-Solving
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-light-muted sm:text-[15px]">
                  {profile.problemSolvingApproach}
                </p>
              </motion.div>

              {/* Technical Interests */}
              <div>
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-light-muted">
                  Core Technical Interests
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {profile.interests.map((interest, idx) => {
                    const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                    return (
                      <motion.div
                        key={interest}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE }}
                        className="flex items-center gap-3 rounded-xl border border-light-border bg-light-surface px-4 py-3.5"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF2FF] text-[#1D4ED8]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium text-light-ink">{interest}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Compact Journey Timeline */}
              <div>
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-light-muted">
                  Development Journey · {experiences.length} Industry Internships
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {JOURNEY_STEPS.map((step, i) => (
                    <motion.div
                      key={step.year}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                      className="rounded-xl border border-light-border bg-light-surface p-4"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1D4ED8]">{step.year}</span>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-light-ink">{step.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-light-muted">{step.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy"
            >
              <img src={lightbox} alt="Convocation ceremony full view" className="max-h-[85vh] w-auto object-contain" />
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => setLightbox(null)}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-ink-text hover:bg-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
