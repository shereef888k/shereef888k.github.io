import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, ExternalLink, HeartPulse, PlayCircle } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { ClinicalPulseLine, GitHubIcon, ProjectVisualArt } from './graphics/VisualAssets';
import { EASE, SectionHeader, TiltCard } from './motion/MotionSystem';

type FilterTab = 'all' | 'healthcare' | 'fullstack' | 'nlp' | 'robotics';

const FILTERS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Projects (7)' },
  { id: 'healthcare', label: 'Healthcare AI' },
  { id: 'fullstack', label: 'AI & Full-Stack' },
  { id: 'nlp', label: 'NLP & Data' },
  { id: 'robotics', label: 'Robotics & IoT' },
];

export default function ProjectsSection({ onOpenProject }: { onOpenProject: (p: Project) => void }) {
  const [filter, setFilter] = useState<FilterTab>('all');

  const filtered = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'healthcare') return Boolean(p.featuredHealthcare);
    if (filter === 'fullstack') {
      return (
        p.id === 'ai-admin-dashboard' ||
        p.id === 'hospital-ai-system' ||
        p.id === 'medical-report-analyzer' ||
        p.id === 'blood-support-system'
      );
    }
    if (filter === 'nlp') {
      return p.id === 'imdb-sentiment-classifier' || p.id === 'netflix-content-explorer';
    }
    if (filter === 'robotics') return p.id === 'human-following-robot';
    return true;
  });

  const flagshipHealthcare = filtered.filter(
    (p) => p.id === 'medical-report-analyzer' || p.id === 'hospital-ai-system',
  );
  const secondaryProjects = filtered.filter(
    (p) => p.id !== 'medical-report-analyzer' && p.id !== 'hospital-ai-system',
  );

  return (
    <section id="projects" className="relative overflow-x-clip bg-navy py-16 sm:py-24 lg:py-28">
      <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[min(95vw,860px)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(54,217,232,0.08),transparent)] blur-2xl"
      />

      <div className="gutter relative z-10">
        <div className="container-max">
          <SectionHeader
            index="04"
            kicker="Featured Work"
            title="Selected AI, Healthcare & Robotics Systems"
            aside={
              <div className="space-y-2">
                <ClinicalPulseLine className="w-full max-w-[224px]" />
                <p className="text-sm leading-relaxed text-muted">
                  Healthcare AI web platforms, clinical triage &amp; report intelligence, analytics dashboards, NLP projects, and autonomous robotics.
                </p>
              </div>
            }
          />

          {/* Mobile-friendly scrollable filter strip with animated active pill */}
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              className="no-scrollbar -mx-[var(--gutter)] flex flex-nowrap gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
              role="tablist"
              aria-label="Filter projects"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`relative min-h-[40px] shrink-0 rounded-xl border px-4 py-2 font-mono text-xs font-medium transition ${
                      active
                        ? 'border-cyan/70 text-cyan shadow-[0_0_20px_rgba(54,217,232,0.16)]'
                        : 'border-white/10 bg-surface text-muted hover:border-white/25 hover:text-ink-text'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-surface-2"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              <HeartPulse className="h-3.5 w-3.5 shrink-0" />
              Healthcare AI Priority Track
            </span>
          </div>

          {/* Flagship Healthcare AI Tier */}
          {flagshipHealthcare.length > 0 && (
            <div className="mb-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
              {flagshipHealthcare.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  featured
                  onOpen={() => onOpenProject(project)}
                />
              ))}
            </div>
          )}

          {/* Secondary Featured Grid */}
          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2">
              {secondaryProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx + flagshipHealthcare.length}
                  onOpen={() => onOpenProject(project)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  featured = false,
  onOpen,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  onOpen: () => void;
}) {
  const reduced = useReducedMotionPref();

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index, 4) * 0.06, ease: EASE }}
      className="h-full min-w-0"
    >
      <TiltCard max={3.5} lift={-5} className="group h-full rounded-2xl">
        <article
          className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface transition-all duration-300 ${
            featured
              ? 'border-cyan/30 shadow-[0_24px_60px_rgba(8,11,20,0.65)] hover:border-cyan/75 hover:shadow-[0_28px_70px_rgba(54,217,232,0.14)]'
              : 'border-white/[0.09] hover:border-electric/60 hover:shadow-[0_24px_60px_rgba(77,141,255,0.12)]'
          }`}
        >
          {/* Dedicated Top Meta Bar (prevents badges overlapping artwork on 320px screens) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-navy/60 px-4 py-2.5 sm:px-6">
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                project.featuredHealthcare ? 'text-cyan' : 'text-electric'
              }`}
            >
              {project.featuredHealthcare ? (
                <HeartPulse className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Cpu className="h-3.5 w-3.5 shrink-0" />
              )}
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-muted">
              {project.status} · {project.year}
            </span>
          </div>

          {/* Unobstructed Visual Cover with smooth hover zoom */}
          <div
            role="button"
            tabIndex={0}
            data-cursor="view"
            onClick={onOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen();
              }
            }}
            aria-label={`Inspect details for ${project.title}`}
            className={`relative cursor-pointer overflow-hidden border-b border-white/[0.07] ${
              featured ? 'aspect-[16/9]' : 'aspect-[16/9.5]'
            }`}
          >
            <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
              <ProjectVisualArt project={project} />
            </div>

            {project.hasHardwareMedia && (
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-navy/90 px-3 py-1 font-mono text-[10px] font-medium text-cyan backdrop-blur sm:left-4">
                <PlayCircle className="h-3.5 w-3.5 shrink-0" />
                4 Photos · 5 Test Videos
              </div>
            )}
          </div>

          {/* Card Content */}
          <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
            <h3 className="font-display text-lg font-bold leading-snug text-ink-text transition-colors duration-200 group-hover:text-cyan sm:text-xl md:text-2xl">
              <button type="button" onClick={onOpen} className="text-left focus-ring">
                {project.title}
              </button>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>

            {featured && (
              <div className="mt-4 rounded-xl border border-white/[0.06] bg-navy/70 p-3.5 transition-colors duration-200 group-hover:border-cyan/25">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan">
                  Problem Solved
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-text/85">{project.problem}</p>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-navy px-2.5 py-1 font-mono text-[11px] text-ink-text/85 transition-colors duration-200 group-hover:border-electric/35 group-hover:text-ink-text"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Bar */}
            <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-5 mt-6">
              <motion.button
                type="button"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                onClick={onOpen}
                className="group/btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-surface-2 px-4 py-2 text-xs font-semibold text-ink-text transition hover:bg-electric hover:text-white"
              >
                Case Details
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </motion.button>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="open"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-cyan/35 bg-cyan/10 px-4 py-2 font-mono text-xs font-medium text-cyan transition hover:bg-cyan/20 active:scale-[0.98]"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="open"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 font-mono text-xs font-medium text-muted transition hover:border-white/35 hover:text-ink-text active:scale-[0.98]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Code
                </a>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
