import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download, FileText } from 'lucide-react';
import { certifications, profile, projects } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';
import { NeuralLatticeCanvas } from './graphics/VisualAssets';
import { AnimatedStat, EASE, Magnetic, RevealHeading, TiltCard } from './motion/MotionSystem';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const latticeParallaxRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  // Gentle mouse-follow ambient glow on desktop only
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 24 });
  const aura1X = useTransform(smoothX, [-1, 1], [-22, 22]);
  const aura1Y = useTransform(smoothY, [-1, 1], [-16, 16]);
  const aura2X = useTransform(smoothX, [-1, 1], [16, -16]);
  const aura2Y = useTransform(smoothY, [-1, 1], [14, -14]);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (latticeParallaxRef.current) {
        gsap.to(latticeParallaxRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
  };

  const revealItem = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE },
    },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={(e) => {
        if (!fine || reduced || e.pointerType === 'touch') return;
        mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
        mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Architectural grid + mouse-reactive ambient depth (desktop only) */}
      <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <motion.div
        aria-hidden
        style={fine && !reduced ? { x: aura1X, y: aura1Y } : undefined}
        className="pointer-events-none absolute -right-24 top-[-14%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(77,141,255,0.16),transparent)] blur-2xl"
      />
      <motion.div
        aria-hidden
        style={fine && !reduced ? { x: aura2X, y: aura2Y } : undefined}
        className="pointer-events-none absolute -left-24 bottom-[-12%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(54,217,232,0.09),transparent)] blur-2xl"
      />

      {/* Interactive 3D neural lattice canvas on separate GSAP layer */}
      <div
        ref={latticeParallaxRef}
        className="pointer-events-none absolute right-[-18%] top-[8%] h-[460px] w-[460px] opacity-45 sm:right-[-6%] sm:h-[580px] sm:w-[580px] lg:right-[1%] lg:top-[7%] lg:h-[640px] lg:w-[640px] lg:opacity-70"
      >
        <NeuralLatticeCanvas />
      </div>

      {/* Main Content */}
      <div className="gutter relative z-10 my-auto">
        <div className="container-max grid items-center gap-10 lg:grid-cols-[1.22fr_minmax(0,0.82fr)] lg:gap-12">
          {/* Left Editorial Typography */}
          <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
            <motion.div variants={revealItem} className="mb-5 flex flex-wrap items-center gap-3">
              {profile.availableForOpportunities && (
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-surface-2/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-cyan">
                  <span className="relative flex h-2 w-2">
                    {!reduced && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#36D9E8]" />
                  </span>
                  {profile.availabilityText}
                </span>
              )}
              <span className="font-mono text-xs tracking-[0.16em] text-dim">
                KASARAGOD, IN · BCA &apos;26
              </span>
            </motion.div>

            <motion.p
              variants={revealItem}
              className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-electric sm:text-sm"
            >
              {profile.heroEyebrow}
            </motion.p>

            <h1 className="font-display text-[clamp(2.15rem,4.5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink-text">
              <RevealHeading as="span" text={profile.heroTitle} immediate delay={0.08} className="block" />
              <RevealHeading
                as="span"
                text={profile.heroSubtitle}
                immediate
                delay={0.22}
                className="mt-1.5 block bg-gradient-to-r from-ink-text via-ink-text to-cyan bg-clip-text text-transparent"
              />
            </h1>

            <motion.p
              variants={revealItem}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Role badges */}
            <motion.div variants={revealItem} className="mt-5 flex flex-wrap gap-2">
              {profile.positions.map((pos) => (
                <span
                  key={pos}
                  className="rounded-md border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-ink-text/90 transition hover:border-electric/45"
                >
                  {pos}
                </span>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div variants={revealItem} className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => scrollTo('#projects', { offset: -74 })}
                  className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-electric px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(77,141,255,0.32)] transition hover:bg-electric/90 sm:px-7"
                >
                  View My Work
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={profile.resumePdf}
                  download="Muhammed-Shereef-K-Resume.pdf"
                  data-cursor="open"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-white/15 bg-surface px-5 py-3 text-sm font-semibold text-ink-text transition hover:border-cyan/60 hover:bg-surface-2 sm:px-6"
                >
                  <Download className="h-4 w-4 text-cyan" />
                  Download Resume
                </a>
              </Magnetic>

              <motion.button
                type="button"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                onClick={onOpenResume}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl px-3.5 py-3 font-mono text-xs font-medium text-muted transition hover:text-ink-text"
              >
                <FileText className="h-4 w-4" />
                Preview CV
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Portrait & Technical Spec Frame */}
          <div ref={parallaxRef} className="mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <TiltCard max={4} lift={0} className="rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-surface/95 p-3 shadow-[0_28px_72px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                  <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.16em] text-muted">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                      MSK // AI_HEALTH_TECH
                    </span>
                    <span className="text-cyan">HEALTHCARE_AI</span>
                  </div>

                  <div className="relative aspect-[4/4.5] overflow-hidden rounded-xl bg-navy">
                    <img
                      src={profile.portrait.src}
                      srcSet={profile.portrait.srcSet}
                      sizes="(max-width: 1024px) 88vw, 400px"
                      alt={profile.portrait.alt}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-85"
                    />

                    <div className="absolute inset-x-4 bottom-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                        Yenepoya University · Microsoft Collab
                      </p>
                      <p className="mt-0.5 font-display text-lg font-semibold text-ink-text">
                        {profile.fullName}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Verified Metrics Strip + Scroll Cue */}
      <div className="gutter relative z-10 mt-10">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          className="container-max flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center"
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
            <div>
              <dd className="font-display text-2xl font-bold text-ink-text">
                <AnimatedStat value={2026} />
              </dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                BCA AI &amp; Robotics Graduate
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-bold text-electric">
                <AnimatedStat value={5} />
              </dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Microsoft Certifications
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-bold text-cyan">
                <AnimatedStat value={projects.length} />
              </dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Featured Projects
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-bold text-ink-text">
                <AnimatedStat value={certifications.length} />
              </dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Verified Credentials
              </dt>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => scrollTo('#about', { offset: -74 })}
            className="group inline-flex items-center gap-3 self-start font-mono text-xs tracking-[0.18em] text-muted transition hover:text-cyan sm:self-auto"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition group-hover:border-cyan/60">
              <span className={reduced ? '' : 'animate-scroll-cue'}>
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
