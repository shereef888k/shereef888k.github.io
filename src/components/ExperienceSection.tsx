import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeader } from './motion/MotionSystem';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection({
  onPreviewPdf,
}: {
  onPreviewPdf: (title: string, url: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced || !sectionRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
            end: 'bottom 72%',
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.exp-node').forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0.65, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 76%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="experience" ref={sectionRef} className="relative overflow-x-clip bg-surface py-16 sm:py-24 lg:py-28">
      <div className="gutter relative z-10">
        <div className="container-max">
          <SectionHeader
            index="03"
            kicker="Professional Experience"
            title="Industry & Healthcare AI Timeline"
            aside={
              <p className="text-sm leading-relaxed text-muted">
                Hands-on internship experience building RAG chatbots, semantic search with FAISS &amp; Sentence Transformers, Flask APIs, NLP pipelines, and medical coding workflows.
              </p>
            }
          />

          <div className="relative pl-7 sm:pl-10">
            {/* Background timeline track */}
            <div aria-hidden className="absolute bottom-2 left-2 top-2 w-px bg-white/10 sm:left-3.5" />
            {/* Animated GSAP timeline fill (scrubs smoothly down & up) */}
            <div
              ref={lineRef}
              aria-hidden
              className="absolute bottom-2 left-2 top-2 w-px origin-top bg-gradient-to-b from-electric via-cyan to-electric sm:left-3.5"
            />

            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={reduced ? undefined : { opacity: 0, y: 24 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE }}
                  className="group relative min-w-0 rounded-2xl border border-white/[0.08] bg-navy p-5 transition duration-300 hover:border-electric/45 sm:p-8"
                >
                  {/* Timeline node animated by GSAP */}
                  <span
                    aria-hidden
                    className="exp-node absolute -left-[28px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan bg-navy shadow-[0_0_12px_rgba(54,217,232,0.45)] sm:-left-[34px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-electric/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-electric transition-transform duration-200 group-hover:translate-x-0.5">
                          <Briefcase className="h-3 w-3" />
                          {exp.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                          <MapPin className="h-3.5 w-3.5 text-dim" />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-ink-text sm:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-cyan">{exp.company}</p>
                    </div>

                    <motion.div
                      initial={reduced ? undefined : { opacity: 0, x: 10 }}
                      whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: 0.15 + idx * 0.08, ease: EASE }}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface-2 px-3.5 py-2 font-mono text-xs font-medium text-ink-text"
                    >
                      <Calendar className="h-3.5 w-3.5 text-electric" />
                      {exp.period}
                    </motion.div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-text/90 sm:text-base">{exp.summary}</p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {exp.highlights.map((item, hIdx) => (
                      <motion.li
                        key={item}
                        initial={reduced ? undefined : { opacity: 0, y: 10 }}
                        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: 0.08 + hIdx * 0.05, ease: EASE }}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-surface/70 p-3.5 text-xs leading-relaxed text-muted sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-electric/45 hover:text-ink-text"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {exp.certificates.map((cert) => (
                        <motion.button
                          key={cert.href}
                          type="button"
                          whileTap={reduced ? undefined : { scale: 0.97 }}
                          onClick={() => onPreviewPdf(`${exp.company} — ${cert.label}`, cert.href)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/35 bg-cyan/10 px-3.5 py-2 font-mono text-xs font-medium text-cyan transition hover:bg-cyan/20"
                        >
                          {cert.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
