import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMedia';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Thin top-of-viewport scroll progress indicator. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotionPref();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-electric via-cyan to-electric"
      style={{ scaleX }}
    />
  );
}

/** Magnetic pointer attraction + tactile press feedback for key interactive controls (desktop fine pointer only). */
export function Magnetic({
  children,
  strength = 0.24,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const x = useSpring(0, { stiffness: 260, damping: 20 });
  const y = useSpring(0, { stiffness: 260, damping: 20 });
  const active = fine && !reduced;

  const onMove = (e: RPointerEvent<HTMLSpanElement>) => {
    if (!active) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={`inline-flex ${className}`}
      style={active ? { x, y } : undefined}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/** Subtle 3D perspective card tilt with electric sheen (disabled on touch/reduced-motion). */
export function TiltCard({
  children,
  max = 4,
  lift = -4,
  className = '',
  glare = true,
  ...rest
}: {
  children: ReactNode;
  max?: number;
  lift?: number;
  className?: string;
  glare?: boolean;
} & Omit<HTMLMotionProps<'div'>, 'children'>) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const active = fine && !reduced;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 22 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 22 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useTransform(
    [gx, gy],
    ([a, b]) => `radial-gradient(circle at ${a} ${b}, rgba(77,141,255,0.12), transparent 58%)`,
  );

  return (
    <motion.div
      {...rest}
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={active ? { rotateX: rx, rotateY: ry, transformPerspective: 1100, ...(rest.style as object) } : rest.style}
      whileHover={active && lift !== 0 ? { y: lift, transition: { duration: 0.25, ease: EASE } } : undefined}
      onPointerMove={(e) => {
        if (!active) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
      {active && glare && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]" style={{ background: glareBg }} />
      )}
    </motion.div>
  );
}

/** Word-by-word masked reveal for editorial display headings. */
export function RevealHeading({
  text,
  className = '',
  delay = 0,
  as = 'h2',
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  immediate?: boolean;
}) {
  const reduced = useReducedMotionPref();
  const Tag = motion[as];
  const words = text.split(' ');

  if (reduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{text}</PlainTag>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: 'show' }
        : { whileInView: 'show', viewport: { once: true, amount: 0.2 } })}
      transition={{ staggerChildren: 0.04, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.06em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '108%', opacity: 0 },
              show: { y: '0%', opacity: 1, transition: { duration: 0.65, ease: EASE } },
            }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Section header supporting both dark navy and strategic light editorial surfaces. */
export function SectionHeader({
  index,
  kicker,
  title,
  aside,
  theme = 'dark',
}: {
  index: string;
  kicker: string;
  title: string;
  aside?: ReactNode;
  theme?: 'dark' | 'light';
}) {
  const isLight = theme === 'light';
  const reduced = useReducedMotionPref();

  return (
    <div
      className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b pb-6 md:mb-12"
      style={{ borderColor: isLight ? '#DCE4F0' : 'rgba(255,255,255,0.08)' }}
    >
      <div className="max-w-3xl">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, x: -12 }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-3 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em]"
        >
          <span className={isLight ? 'text-[#1D4ED8]' : 'text-cyan'}>{index}</span>
          <motion.span
            initial={reduced ? undefined : { scaleX: 0 }}
            whileInView={reduced ? undefined : { scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="h-px w-6 origin-left"
            style={{ background: isLight ? '#CBD5E1' : 'rgba(77,141,255,0.55)' }}
          />
          <span className={isLight ? 'text-[#475569]' : 'text-muted'}>{kicker}</span>
        </motion.div>
        <RevealHeading
          as="h2"
          text={title}
          className={`font-display text-[clamp(1.95rem,4.2vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.03em] ${
            isLight ? 'text-[#080B14]' : 'text-ink-text'
          }`}
        />
      </div>
      {aside && (
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          className="max-w-sm"
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}

/** Animates verified numeric values smoothly on scroll entrance. */
export function AnimatedStat({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduced = useReducedMotionPref();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const duration = 850;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduced]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

const CURSOR_LABELS: Record<string, string> = {
  view: 'VIEW',
  open: 'OPEN',
  copy: 'COPY',
  close: 'CLOSE',
};

/** Subtle precision cursor on desktop fine-pointer devices only; hides immediately on touch. */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [touchUsed, setTouchUsed] = useState(false);
  const enabled = fine && !reduced && !touchUsed;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 580, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 580, damping: 40, mass: 0.4 });

  const [mode, setMode] = useState<string | null>(null);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const onTouch = () => setTouchUsed(true);
    window.addEventListener('touchstart', onTouch, { passive: true, once: true });
    return () => window.removeEventListener('touchstart', onTouch);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }
    document.documentElement.classList.add('has-custom-cursor');
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setTouchUsed(true);
        return;
      }
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      setMode(tagged?.dataset.cursor ?? null);
      setHoverInteractive(!tagged && !!target?.closest('a,button,[role="button"]'));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const label = mode ? CURSOR_LABELS[mode] ?? mode.toUpperCase() : null;
  const size = label ? 56 : hoverInteractive ? 28 : 9;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.86 : 1,
        backgroundColor: label ? 'rgba(77, 141, 255, 0.92)' : hoverInteractive ? 'rgba(54, 217, 232, 0.14)' : 'rgba(245, 247, 252, 0.95)',
        borderColor: hoverInteractive && !label ? 'rgba(54, 217, 232, 0.75)' : 'rgba(255,255,255,0)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
    >
      <span className="absolute inset-0 rounded-full border" style={{ borderColor: 'inherit' }} />
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
