import { useEffect, useRef } from 'react';
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMedia';
import type { Project } from '../../data/portfolio';

/**
 * Interactive 3D-projected neural lattice + orbital geometry canvas for the Hero backdrop.
 * Pauses cleanly when scrolled out of view and respects reduced-motion preferences.
 */
export function NeuralLatticeCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const nodeCount = 46;
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = i % 3 === 0 ? 1.04 : i % 2 === 0 ? 0.78 : 0.56;
      return {
        x: Math.sin(phi) * Math.cos(theta) * radius,
        y: Math.sin(phi) * Math.sin(theta) * radius,
        z: Math.cos(phi) * radius,
        pulseOffset: i * 0.45,
        isCyan: i % 4 === 0,
      };
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.68) edges.push([i, j]);
      }
    }

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const effectiveDpr = width < 480 ? Math.min(window.devicePixelRatio || 1, 1.5) : dpr;
      canvas.width = width * effectiveDpr;
      canvas.height = height * effectiveDpr;
      ctx.setTransform(effectiveDpr, 0, 0, effectiveDpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!fine || reduced || e.pointerType === 'touch') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let running = false;
    let angleY = 0.4;
    const angleX = 0.22;

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!reduced) {
        angleY += 0.002;
        smoothX += (pointerX - smoothX) * 0.04;
        smoothY += (pointerY - smoothY) * 0.04;
      }

      const rotY = angleY + smoothX;
      const rotX = angleX + smoothY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.38;

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * scale * perspective,
          sy: cy + y2 * scale * perspective,
          z: z2,
          isCyan: n.isCyan,
          pulseOffset: n.pulseOffset,
        };
      });

      ctx.save();
      ctx.strokeStyle = 'rgba(77, 141, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.18, scale * 1.18, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(54, 217, 232, 0.16)';
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.35, scale * 0.5, -0.32 + smoothY * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depthAlpha = Math.max(0.05, ((a.z + b.z) * 0.5 + 1.1) * 0.16);
        ctx.strokeStyle =
          a.isCyan || b.isCyan ? `rgba(54, 217, 232, ${depthAlpha})` : `rgba(77, 141, 255, ${depthAlpha})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      for (const p of projected) {
        const pulse = reduced ? 1 : 0.82 + 0.22 * Math.sin(time * 0.002 + p.pulseOffset);
        const radius = Math.max(1.4, (2.2 + p.z * 1.05) * pulse);
        const alpha = Math.min(0.95, Math.max(0.24, (p.z + 1.1) * 0.45));
        ctx.fillStyle = p.isCyan ? `rgba(54, 217, 232, ${alpha})` : `rgba(77, 141, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduced) {
      renderFrame(0);
    } else {
      const tick = (now: number) => {
        renderFrame(now);
        raf = requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      });
      io.observe(canvas);
      return () => {
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        cancelAnimationFrame(raf);
      };
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [fine, reduced]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}

/** High-craft domain architectural schematic & hardware cover visuals for each project. */
export function ProjectVisualArt({ project, className = '' }: { project: Project; className?: string }) {
  if (project.visual === 'robot-hardware') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0B101D] ${className}`}>
        <img
          src="./1.jpeg"
          alt="Human Following Robot hardware prototype with Arduino and ultrasonic sensors"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/35 to-transparent" />
        <svg viewBox="0 0 480 260" className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden>
          <path d="M24 24 H56 M24 24 V52" stroke="#36D9E8" strokeWidth="1.5" fill="none" />
          <path d="M456 24 H424 M456 24 V52" stroke="#36D9E8" strokeWidth="1.5" fill="none" />
          <circle cx="388" cy="76" r="26" stroke="#36D9E8" strokeOpacity="0.5" strokeDasharray="4 4" fill="none" />
          <circle cx="388" cy="76" r="44" stroke="#4D8DFF" strokeOpacity="0.28" fill="none" />
          <text x="330" y="138" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.4">
            ULTRASONIC + IR
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0C1220] ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(90% 80% at 85% 15%, ${project.accent}24, transparent 60%), linear-gradient(160deg, #101728 0%, #080B14 100%)`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(77,141,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(77,141,255,0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <svg viewBox="0 0 480 260" className="relative h-full w-full" aria-hidden>
        {project.visual === 'medical-report' && (
          <g fill="none">
            <rect x="30" y="42" width="144" height="174" rx="10" stroke="#36D9E8" strokeOpacity="0.6" strokeWidth="1.5" fill="#080B14" fillOpacity="0.82" />
            <text x="44" y="64" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.3">
              PDF / IMAGE LAB
            </text>
            <line x1="44" y1="84" x2="152" y2="84" stroke="#F5F7FC" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="44" y="102" width="114" height="24" rx="5" stroke="#36D9E8" strokeOpacity="0.6" fill="#36D9E8" fillOpacity="0.1" />
            <text x="53" y="117" fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8">
              TESSERACT OCR
            </text>
            <rect x="44" y="136" width="114" height="24" rx="5" stroke="#4D8DFF" strokeOpacity="0.55" fill="#4D8DFF" fillOpacity="0.1" />
            <text x="53" y="151" fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8">
              PDFPLUMBER
            </text>
            <line x1="44" y1="180" x2="140" y2="180" stroke="#A3AEC0" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />

            <path d="M174 128 H206" stroke="#36D9E8" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="206" y="104" width="70" height="48" rx="8" stroke="#4D8DFF" strokeWidth="1.6" fill="#101522" />
            <text x="241" y="125" textAnchor="middle" fill="#4D8DFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
              FLASK
            </text>
            <text x="241" y="139" textAnchor="middle" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              EXTRACT
            </text>
            <path d="M276 128 H306" stroke="#4D8DFF" strokeWidth="1.8" />

            <rect x="306" y="42" width="144" height="174" rx="10" stroke="#4D8DFF" strokeOpacity="0.55" strokeWidth="1.5" fill="#101522" fillOpacity="0.9" />
            <text x="320" y="64" fill="#4D8DFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.2">
              REACT + CHAT
            </text>
            <path
              d="M320 98 H340 L348 78 L358 114 L368 88 L376 98 H434"
              stroke="#36D9E8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="320" y="130" width="114" height="22" rx="4" fill="#4D8DFF" fillOpacity="0.2" stroke="#4D8DFF" strokeOpacity="0.35" />
            <text x="328" y="144" fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              BLOOD INDICATORS
            </text>
            <rect x="320" y="162" width="114" height="22" rx="4" fill="#36D9E8" fillOpacity="0.16" stroke="#36D9E8" strokeOpacity="0.35" />
            <text x="328" y="176" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              CONTEXT CHAT
            </text>
          </g>
        )}

        {project.visual === 'hospital-triage' && (
          <g fill="none">
            <rect x="28" y="88" width="118" height="84" rx="10" stroke="#4D8DFF" strokeOpacity="0.65" strokeWidth="1.5" fill="#080B14" fillOpacity="0.82" />
            <text x="42" y="110" fill="#4D8DFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.2">
              NEXT.JS UI
            </text>
            <path d="M44 134 H62 M53 125 V143" stroke="#36D9E8" strokeWidth="2.4" strokeLinecap="round" />
            <text x="72" y="138" fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              SYMPTOMS
            </text>
            <text x="42" y="156" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              URGENCY SCORE
            </text>

            <path d="M146 130 H194" stroke="#4D8DFF" strokeWidth="1.8" />
            <polygon points="236,86 280,130 236,174 192,130" stroke="#36D9E8" strokeWidth="1.8" fill="#101522" />
            <text x="236" y="127" textAnchor="middle" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="600">
              FASTAPI
            </text>
            <text x="236" y="140" textAnchor="middle" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="7">
              RF MODEL
            </text>

            <path d="M280 130 C306 130 304 64 334 64" stroke="#36D9E8" strokeOpacity="0.9" strokeWidth="1.6" />
            <path d="M280 130 H334" stroke="#4D8DFF" strokeOpacity="0.85" strokeWidth="1.6" />
            <path d="M280 130 C306 130 304 196 334 196" stroke="#4D8DFF" strokeOpacity="0.55" strokeWidth="1.6" />

            {[
              { y: 42, stroke: '#36D9E8', label: 'TRIAGE RULES' },
              { y: 108, stroke: '#4D8DFF', label: 'DEPT ROUTING' },
              { y: 174, stroke: '#4D8DFF', label: 'SQLITE HISTORY' },
            ].map((dept) => (
              <g key={dept.label}>
                <rect x="334" y={dept.y} width="118" height="44" rx="8" stroke={dept.stroke} strokeOpacity="0.6" fill="#101522" fillOpacity="0.88" />
                <text x="348" y={dept.y + 26} fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="0.8">
                  {dept.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {project.visual === 'blood-support' && (
          <g fill="none">
            <circle cx="138" cy="130" r="56" stroke="#4D8DFF" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="138" cy="130" r="34" stroke="#36D9E8" strokeOpacity="0.7" strokeWidth="1.5" fill="#101522" />
            <path
              d="M138 114 C138 114 125 128 125 136 C125 143.2 130.8 148 138 148 C145.2 148 151 143.2 151 136 C151 128 138 114 138 114 Z"
              stroke="#36D9E8"
              strokeWidth="2"
              fill="#4D8DFF"
              fillOpacity="0.22"
            />
            <path d="M194 130 H248" stroke="#4D8DFF" strokeWidth="1.6" strokeDasharray="4 4" />
            <rect x="248" y="48" width="200" height="164" rx="12" stroke="#4D8DFF" strokeOpacity="0.55" fill="#101522" fillOpacity="0.88" />
            <text x="266" y="72" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.2">
              NODE · EXPRESS · MONGODB
            </text>
            {['BLOOD-GROUP MATCHING', 'DONOR AVAILABILITY', 'WHATSAPP CONTACT LINK'].map((row, idx) => (
              <g key={row}>
                <rect x="266" y={90 + idx * 36} width="164" height="26" rx="5" fill="#080B14" stroke="#4D8DFF" strokeOpacity="0.35" />
                <circle cx="280" cy={103 + idx * 36} r="4" fill={idx === 0 ? '#36D9E8' : '#4D8DFF'} />
                <text x="292" y={106 + idx * 36} fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="7.8">
                  {row}
                </text>
              </g>
            ))}
          </g>
        )}

        {project.visual === 'admin-dashboard' && (
          <g fill="none">
            <rect x="40" y="38" width="400" height="184" rx="12" stroke="#4D8DFF" strokeOpacity="0.55" strokeWidth="1.5" fill="#080B14" fillOpacity="0.88" />
            <line x1="40" y1="70" x2="440" y2="70" stroke="#4D8DFF" strokeOpacity="0.22" />
            <circle cx="62" cy="54" r="4" fill="#36D9E8" />
            <circle cx="76" cy="54" r="4" fill="#4D8DFF" fillOpacity="0.65" />
            <circle cx="90" cy="54" r="4" fill="#A3AEC0" fillOpacity="0.4" />
            <text x="110" y="57" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.2">
              NEXT.JS · TYPESCRIPT · REST APIS
            </text>
            {[
              { x: 64, y: 90, title: 'DOC UPLOAD', stroke: '#36D9E8' },
              { x: 248, y: 90, title: 'FILE MANAGER', stroke: '#4D8DFF' },
              { x: 64, y: 150, title: 'BACKEND STATUS', stroke: '#4D8DFF' },
              { x: 248, y: 150, title: 'CHATBOT TEST', stroke: '#36D9E8' },
            ].map((panel) => (
              <g key={panel.title}>
                <rect x={panel.x} y={panel.y} width="168" height="46" rx="8" fill="#101522" stroke={panel.stroke} strokeOpacity="0.45" />
                <circle cx={panel.x + 16} cy={panel.y + 23} r="4.5" fill={panel.stroke} />
                <text x={panel.x + 30} y={panel.y + 26} fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  {panel.title}
                </text>
              </g>
            ))}
          </g>
        )}

        {project.visual === 'imdb-sentiment' && (
          <g fill="none">
            <rect x="38" y="64" width="168" height="132" rx="10" stroke="#36D9E8" strokeOpacity="0.5" fill="#080B14" fillOpacity="0.82" />
            <text x="54" y="88" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              IMDB REVIEW TEXT
            </text>
            <line x1="54" y1="108" x2="184" y2="108" stroke="#F5F7FC" strokeOpacity="0.35" strokeWidth="2.2" />
            <line x1="54" y1="126" x2="168" y2="126" stroke="#A3AEC0" strokeOpacity="0.3" strokeWidth="2" />
            <line x1="54" y1="144" x2="176" y2="144" stroke="#A3AEC0" strokeOpacity="0.25" strokeWidth="2" />
            <text x="54" y="174" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              PREPROCESSING · NLP
            </text>

            <path d="M206 130 H268" stroke="#36D9E8" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="268" y="72" width="174" height="50" rx="8" fill="#101522" stroke="#36D9E8" strokeOpacity="0.65" />
            <text x="286" y="101" fill="#36D9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">
              + POSITIVE SENTIMENT
            </text>
            <rect x="268" y="138" width="174" height="50" rx="8" fill="#101522" stroke="#4D8DFF" strokeOpacity="0.45" />
            <text x="286" y="167" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="9">
              - NEGATIVE SENTIMENT
            </text>
          </g>
        )}

        {project.visual === 'netflix-explorer' && (
          <g fill="none">
            <rect x="40" y="42" width="400" height="176" rx="12" stroke="#4D8DFF" strokeOpacity="0.55" fill="#080B14" fillOpacity="0.86" />
            <text x="64" y="70" fill="#4D8DFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="1.2">
              PYTHON CATALOG DATA ANALYSIS
            </text>
            {[0, 1, 2, 3, 4, 5].map((b) => {
              const h = [52, 84, 64, 98, 72, 108][b];
              return (
                <rect
                  key={b}
                  x={66 + b * 34}
                  y={196 - h}
                  width="20"
                  height={h}
                  rx="4"
                  fill={b % 2 === 0 ? '#4D8DFF' : '#36D9E8'}
                  fillOpacity={0.35 + b * 0.08}
                />
              );
            })}
            <rect x="284" y="92" width="134" height="44" rx="8" fill="#101522" stroke="#36D9E8" strokeOpacity="0.55" />
            <text x="300" y="118" fill="#F5F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              MOVIES vs TV SHOWS
            </text>
            <rect x="284" y="148" width="134" height="44" rx="8" fill="#101522" stroke="#4D8DFF" strokeOpacity="0.45" />
            <text x="300" y="174" fill="#A3AEC0" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              GENRE CLUSTERS
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Crisp ECG + neural pulse accent SVG for healthcare AI section dividers. */
export function ClinicalPulseLine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 32" fill="none" className={`h-6 w-auto ${className}`} aria-hidden>
      <path
        d="M0 16 H112 L124 16 L132 6 L142 26 L152 10 L160 16 H204 L214 8 L224 22 L232 16 H360"
        stroke="url(#pulse-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="160" cy="16" r="2.5" fill="#36D9E8" />
      <circle cx="232" cy="16" r="2.5" fill="#4D8DFF" />
      <defs>
        <linearGradient id="pulse-grad" x1="0" y1="16" x2="360" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4D8DFF" stopOpacity="0" />
          <stop offset="0.35" stopColor="#4D8DFF" stopOpacity="0.8" />
          <stop offset="0.65" stopColor="#36D9E8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#36D9E8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
