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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 24 });
  const aura1X = useTransform(smoothX, [-1, 1], [-20, 20]);
  const aura1Y = useTransform(smoothY, [-1, 1], [-14, 14]);
  const aura2X = useTransform(smoothX, [-1, 1], [14, -14]);
  const aura2Y = useTransform(smoothY, [-1, 1], [12, -12]);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          yPercent: 6,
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
          yPercent: -5,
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
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };

  const revealItem = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-navy pt-20 pb-8 sm:pt-24 md:pb-10 lg:pt-24"
    >
      {/* Architectural grid + mouse-reactive ambient depth (desktop only) */}
      <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <motion.div
        aria-hidden
        style={fine && !reduced ? { x: aura1X, y: aura1Y } : undefined}
        className="pointer-events-none absolute right-0 top-0 h-[min(85vw,560px)] w-[min(85vw,560px)] -translate-y-1/4 translate-x-1/4 rounded-full bg-[radial-gradient(closest-side,rgba(77,141,255,0.16),transparent)] blur-2xl"
      />
      <motion.div
        aria-hidden
        style={fine && !reduced ? { x: aura2X, y: aura2Y } : undefined}
        className="pointer-events-none absolute bottom-0 left-0 h-[min(75vw,440px)] w-[min(75vw,440px)] -translate-x-1/4 translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,rgba(54,217,232,0.09),transparent)] blur-2xl"
      />

      {/* Main Content */}
      <div className="gutter relative z-10 my-auto">
        <div className="container-max relative grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.82fr)] lg:gap-10 xl:gap-14">
          {/* Interactive 3D neural lattice anchored cleanly inside container */}
          <div
            ref={latticeParallaxRef}
            aria-hidden
            className="pointer-events-none absolute right-0 top-1/2 h-[min(86vw,440px)] w-[min(86vw,440px)] -translate-y-1/2 opacity-40 sm:opacity-50 lg:right-[-2%] lg:h-[520px] lg:w-[520px] lg:opacity-70 xl:h-[580px] xl:w-[580px]"
          >
            <NeuralLatticeCanvas />
          </div>

          {/* Left Editorial Typography */}
          <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 min-w-0 max-w-3xl">
            <motion.div variants={revealItem} className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5">
              {profile.availableForOpportunities && (
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-cyan/30 bg-surface-2/90 px-3 py-1.5 font-mono text-[10px] font-medium leading-snug text-cyan sm:px-3.5 sm:text-[11px]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    {!reduced && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#36D9E8]" />
                  </span>
                  <span>{profile.availabilityText}</span>
                </span>
              )}
              <span className="font-mono text-[11px] tracking-[0.14em] text-dim sm:text-xs">
                KASARAGOD, IN · BCA &apos;26
              </span>
            </motion.div>

            <motion.p
              variants={revealItem}
              className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-electric sm:text-sm"
            >
              {profile.heroEyebrow}
            </motion.p>

            <h1 className="font-display text-[clamp(1.75rem,4.1vw,4.15rem)] font-bold leading-[1.0] tracking-[-0.03em] text-ink-text">
              <RevealHeading as="span" text={profile.heroTitle} immediate delay={0.08} className="block" />
              <RevealHeading
                as="span"
                text={profile.heroSubtitle}
                immediate
                delay={0.2}
                className="mt-1.5 block bg-gradient-to-r from-ink-text via-ink-text to-cyan bg-clip-text text-transparent"
              />
            </h1>

            <motion.p
              variants={revealItem}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base md:text-[17px]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Role badges */}
            <motion.div variants={revealItem} className="mt-5 flex flex-wrap gap-2">
              {profile.positions.map((pos) => (
                <span
                  key={pos}
                  className="rounded-md border border-white/10 bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-text/90 transition hover:border-electric/45 sm:px-3 sm:text-xs"
                >
                  {pos}
                </span>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div variants={revealItem} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <Magnetic>
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => scrollTo('#projects', { offset: -74 })}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(77,141,255,0.32)] transition hover:bg-electric/90 sm:min-h-12 sm:px-7 sm:py-3"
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-surface px-4 py-2.5 text-sm font-semibold text-ink-text transition hover:border-cyan/60 hover:bg-surface-2 sm:min-h-12 sm:px-6 sm:py-3"
                >
                  <Download className="h-4 w-4 shrink-0 text-cyan" />
                  Download Resume
                </a>
              </Magnetic>

              <motion.button
                type="button"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                onClick={onOpenResume}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2.5 font-mono text-xs font-medium text-muted transition hover:text-ink-text sm:min-h-12"
              >
                <FileText className="h-4 w-4" />
                Preview CV
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Portrait & Technical Spec Frame */}
          <div ref={parallaxRef} className="relative z-10 mx-auto w-full min-w-0 max-w-[280px] sm:max-w-[340px] lg:max-w-[380px] xl:max-w-[400px]">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <TiltCard max={4} lift={0} className="rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-surface/95 p-2.5 shadow-[0_28px_72px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:p-3">
                  <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[10px] tracking-[0.14em] text-muted">
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      MSK // AI_TECH
                    </span>
                    <span className="shrink-0 text-cyan">HEALTHCARE_AI</span>
                  </div>

                  <div className="relative aspect-[4/4.4] overflow-hidden rounded-xl bg-navy">
                    <img
                      src={profile.portrait.src}
                      srcSet={profile.portrait.srcSet}
                      sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
                      alt={profile.portrait.alt}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-85"
                    />

                    <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-cyan sm:text-[10px]">
                        Yenepoya University · Microsoft Collab
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-ink-text sm:text-lg">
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
      <div className="gutter relative z-10 mt-8 sm:mt-10">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
          className="container-max flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-8 md:gap-10">
            <div>
              <dd className="font-display text-xl font-bold text-ink-text sm:text-2xl">
                <AnimatedStat value={2026} />
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
                BCA AI &amp; Robotics
              </dt>
            </div>
            <div>
              <dd className="font-display text-xl font-bold text-electric sm:text-2xl">
                <AnimatedStat value={5} />
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
                Microsoft Certs
              </dt>
            </div>
            <div>
              <dd className="font-display text-xl font-bold text-cyan sm:text-2xl">
                <AnimatedStat value={projects.length} />
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
                Featured Projects
              </dt>
            </div>
            <div>
              <dd className="font-display text-xl font-bold text-ink-text sm:text-2xl">
                <AnimatedStat value={certifications.length} />
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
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
