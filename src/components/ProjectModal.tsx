import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Image as ImageIcon, Play, X } from 'lucide-react';
import { projects, robotMedia, type Project } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { GitHubIcon, ProjectVisualArt } from './graphics/VisualAssets';
import { EASE } from './motion/MotionSystem';

export default function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: Project;
  onClose: () => void;
  onSwitch: (p: Project) => void;
}) {
  useScrollLock(true);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mediaTab, setMediaTab] = useState<'videos' | 'photos'>('videos');
  const [activeVideo, setActiveVideo] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxPhoto) {
          setLightboxPhoto(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose, lightboxPhoto]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const otherProjects = projects.filter((p) => p.id !== project.id);

  return (
    <motion.div
      className="fixed inset-0 z-[140]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
    >
      <motion.div
        className="absolute inset-0 bg-navy/85 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <div
        ref={scrollerRef}
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain p-0 sm:p-6 md:p-10"
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="relative mx-auto min-h-full max-w-4xl overflow-hidden border border-white/10 bg-surface shadow-2xl sm:min-h-0 sm:rounded-2xl"
        >
          {/* Header Visual (flex layout prevents title overlapping close button on 320px screens) */}
          <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden p-5 pt-16 sm:min-h-[280px] sm:p-8 sm:pt-20">
            <div className="absolute inset-0">
              <ProjectVisualArt project={project} />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/45 to-transparent" />
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="close"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-navy/85 text-ink-text backdrop-blur transition hover:border-cyan hover:text-cyan"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative z-10 min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-full border border-cyan/40 bg-navy/85 px-3 py-1 text-cyan">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/15 bg-navy/85 px-2.5 py-1 text-muted">
                  {project.status} · {project.year}
                </span>
              </div>
              <h2
                id={`modal-title-${project.id}`}
                className="font-display text-2xl font-bold leading-tight text-ink-text sm:text-4xl"
              >
                {project.title}
              </h2>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-8 p-5 sm:p-8">
            <p className="text-base leading-relaxed text-ink-text/95 sm:text-lg">{project.summary}</p>

            {/* Problem & Technical Implementation Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-navy/80 p-5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan">
                  Problem Solved
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-navy/80 p-5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-electric">
                  Technical Implementation
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.implementation}</p>
              </div>
            </div>

            {/* Links */}
            {(project.live || project.github) && (
              <div className="flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric/90"
                  >
                    Open Live Demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-navy px-5 py-2.5 text-sm font-semibold text-ink-text transition hover:border-cyan/60"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View GitHub Repository
                  </a>
                )}
              </div>
            )}

            {/* Verified Capabilities */}
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                Key Capabilities
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-navy/75 p-3.5 text-sm text-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hardware Media Gallery for Human Following Robot */}
            {project.hasHardwareMedia && (
              <div className="rounded-2xl border border-cyan/25 bg-navy p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                      Hardware Prototype Documentation
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Actual build photos and live test demonstrations of the Human Following Robot.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setMediaTab('videos')}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                        mediaTab === 'videos' ? 'bg-electric text-white' : 'bg-surface-2 text-muted hover:text-ink-text'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5" />
                      Videos ({robotMedia.videos.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaTab('photos')}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                        mediaTab === 'photos' ? 'bg-electric text-white' : 'bg-surface-2 text-muted hover:text-ink-text'
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      Photos ({robotMedia.images.length})
                    </button>
                  </div>
                </div>

                {mediaTab === 'videos' ? (
                  <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                      <video
                        key={robotMedia.videos[activeVideo].src}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full object-contain"
                      >
                        <source src={robotMedia.videos[activeVideo].src} type="video/mp4" />
                      </video>
                      <div className="border-t border-white/10 bg-surface px-4 py-2.5 font-mono text-xs text-ink-text">
                        Demo 0{activeVideo + 1}: {robotMedia.videos[activeVideo].title}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {robotMedia.videos.map((v, i) => (
                        <button
                          key={v.src}
                          type="button"
                          onClick={() => setActiveVideo(i)}
                          className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                            activeVideo === i
                              ? 'border-cyan/60 bg-surface-2 text-ink-text'
                              : 'border-white/10 bg-surface/60 text-muted hover:text-ink-text'
                          }`}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy font-mono text-xs text-cyan">
                            0{i + 1}
                          </span>
                          <span className="text-xs font-medium">{v.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {robotMedia.images.map((img) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setLightboxPhoto(img)}
                        className="group overflow-hidden rounded-xl border border-white/10 bg-surface"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Stack */}
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-navy px-3 py-1.5 font-mono text-xs text-ink-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Switch to another project */}
            <div className="border-t border-white/10 pt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Explore Other Projects
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {otherProjects.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSwitch(p)}
                    className="rounded-xl border border-white/10 bg-navy p-3.5 text-left transition hover:border-electric/60"
                  >
                    <p className="font-mono text-[10px] text-cyan">{p.category}</p>
                    <p className="mt-1 truncate text-sm font-semibold text-ink-text">{p.shortTitle}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-navy/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy"
            >
              <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} className="max-h-[85vh] w-auto object-contain" />
              <button
                type="button"
                aria-label="Close hardware photo"
                onClick={() => setLightboxPhoto(null)}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-ink-text hover:bg-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
