import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Database, HeartPulse, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeader } from './motion/MotionSystem';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  'programming-data': Code2,
  'ai-ml': Cpu,
  'backend-fullstack': Server,
  cloud: Cloud,
  healthcare: HeartPulse,
  'robotics-iot': Database,
  'developer-tools': Wrench,
};

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');
  const reduced = useReducedMotionPref();

  const visibleCategories =
    selectedId === 'all' ? skillCategories : skillCategories.filter((c) => c.id === selectedId);

  return (
    <section id="skills" className="relative overflow-x-clip bg-navy py-16 sm:py-24 lg:py-28">
      <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="gutter relative z-10">
        <div className="container-max">
          <SectionHeader
            index="02"
            kicker="Technical Capabilities"
            title="Interactive Skill Architecture"
            aside={
              <p className="text-sm leading-relaxed text-muted">
                Structured by domain across programming, AI/ML pipelines, backend services, cloud platforms, healthcare tech, and robotics.
              </p>
            }
          />

          {/* Mobile-friendly horizontally scrollable domain tabs with animated active pill */}
          <div
            className="no-scrollbar -mx-[var(--gutter)] mb-10 flex flex-nowrap gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            role="tablist"
            aria-label="Skill domains"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`relative min-h-[40px] shrink-0 rounded-xl border px-4 py-2 font-mono text-xs font-medium transition ${
                selectedId === 'all'
                  ? 'border-electric text-ink-text shadow-[0_0_20px_rgba(77,141,255,0.2)]'
                  : 'border-white/10 bg-surface text-muted hover:border-white/25 hover:text-ink-text'
              }`}
            >
              {selectedId === 'all' && (
                <motion.span
                  layoutId="skill-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-electric/15"
                />
              )}
              <span className="relative z-10">
                All Domains ({skillCategories.reduce((sum, c) => sum + c.skills.length, 0)})
              </span>
            </button>

            {skillCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] ?? Code2;
              const active = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(cat.id)}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-medium transition ${
                    active
                      ? 'border-cyan/70 text-cyan shadow-[0_0_20px_rgba(54,217,232,0.16)]'
                      : 'border-white/10 bg-surface text-muted hover:border-white/25 hover:text-ink-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-surface-2"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Domain Groups Grid */}
          <div
            className={`grid grid-cols-[minmax(0,1fr)] gap-6 ${
              selectedId === 'all' ? 'md:grid-cols-2 xl:grid-cols-3' : ''
            }`}
          >
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <motion.article
                  key={category.id}
                  initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.985 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: Math.min(idx, 5) * 0.05, ease: EASE }}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface p-5 transition hover:border-electric/45 sm:p-6"
                >
                  {/* Animated top accent indicator line when section/card becomes visible */}
                  <motion.div
                    aria-hidden
                    initial={reduced ? undefined : { scaleX: 0 }}
                    whileInView={reduced ? undefined : { scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.04, ease: EASE }}
                    className="absolute inset-x-0 top-0 h-[2px] origin-left opacity-70"
                    style={{ background: `linear-gradient(90deg, ${category.accent}, transparent)` }}
                  />

                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface-2 transition-transform duration-300 group-hover:scale-105"
                          style={{ color: category.accent }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-xl font-bold text-ink-text">{category.title}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{category.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-dim">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: category.accent }}
                      />
                      {category.skills.length}
                    </span>
                  </div>

                  <ul
                    className={`mt-5 grid grid-cols-[minmax(0,1fr)] gap-2.5 ${
                      selectedId === 'all' ? 'min-[560px]:grid-cols-2' : 'min-[560px]:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {category.skills.map((skill, sIdx) => (
                      <motion.li
                        key={skill.name}
                        initial={reduced ? undefined : { opacity: 0, y: 10 }}
                        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: Math.min(sIdx, 8) * 0.03, ease: EASE }}
                        className="group/item flex min-w-0 items-start gap-3 rounded-xl border border-white/[0.05] bg-navy/75 px-3.5 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-cyan/40 hover:bg-surface-2/85"
                      >
                        <span
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-semibold transition-transform duration-200 group-hover/item:scale-105"
                          style={{
                            backgroundColor: `${category.accent}18`,
                            color: category.accent,
                            border: `1px solid ${category.accent}35`,
                          }}
                        >
                          {skill.tag}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink-text">{skill.name}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-muted">{skill.context}</p>
                          {selectedId !== 'all' && skill.evidence && (
                            <p className="mt-1.5 font-mono text-[10px] text-cyan">{skill.evidence}</p>
                          )}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
