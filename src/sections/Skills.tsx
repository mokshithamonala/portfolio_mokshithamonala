import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { skillCards, skillFilterCategories, SkillCardItem } from '../data/skills';
import { TechLogo, techAccentColors } from '../components/TechLogo';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

interface Body {
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vrot: number;
}

const RADIUS = 37;
const GRAVITY = 900;
const DAMPING = 0.72;
const WALL_BOUNCE = 0.56;

const compactLabel = (name: string) =>
  name
    .replace('Gnani Prisma V3.0', 'Prisma V3')
    .replace('Speech Recognition', 'Speech')
    .replace('Voice Synthesis', 'Voice TTS')
    .replace('Generative AI', 'Gen AI')
    .replace('Tailwind CSS', 'Tailwind')
    .replace('REST APIs', 'REST')
    .replace('PostgreSQL', 'Postgres');

export const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const bodyElsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const bodiesRef = useRef<Body[]>([]);
  const dragRef = useRef<{
    name: string;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
  } | null>(null);

  const [activeCategory, setActiveCategory] =
    useState<(typeof skillFilterCategories)[number]>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillCardItem | null>(null);

  const visibleSkills = useMemo(
    () =>
      activeCategory === 'All'
        ? skillCards
        : skillCards.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  // Physics stickers (deduped up to 28 so sandbox feels lively & uncluttered)
  const sandboxSkills = useMemo(() => visibleSkills.slice(0, 28), [visibleSkills]);

  const seedBodies = useCallback(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    const width = arena.clientWidth || 680;
    const height = arena.clientHeight || 420;
    const cols = Math.max(3, Math.floor((width - 24) / (RADIUS * 2.1)));

    bodiesRef.current = sandboxSkills.map((skill, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const spacingX = (width - RADIUS * 2 - 20) / Math.max(1, cols - 1);
      const x =
        cols === 1
          ? width / 2
          : RADIUS + 10 + col * spacingX + (row % 2 === 1 ? 8 : -8);
      const clampedX = Math.max(RADIUS + 4, Math.min(width - RADIUS - 4, x));
      const y = Math.max(
        RADIUS + 8,
        height - RADIUS - 12 - row * (RADIUS * 1.94) - Math.random() * 24
      );
      return {
        name: skill.name,
        x: clampedX,
        y,
        vx: (Math.random() - 0.5) * 90,
        vy: -Math.random() * 50,
        r: RADIUS,
        rot: (Math.random() - 0.5) * 24,
        vrot: (Math.random() - 0.5) * 36,
      };
    });
  }, [sandboxSkills]);

  const handleShake = () => {
    for (const b of bodiesRef.current) {
      b.vy = -(360 + Math.random() * 340);
      b.vx = (Math.random() - 0.5) * 620;
      b.vrot = (Math.random() - 0.5) * 220;
    }
  };

  useEffect(() => {
    seedBodies();
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyTransforms = () => {
      for (const b of bodiesRef.current) {
        const el = bodyElsRef.current[b.name];
        if (!el) continue;
        el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.rot}deg)`;
      }
    };

    applyTransforms();
    if (reduced) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;

      const arena = arenaRef.current;
      const width = arena?.clientWidth || 680;
      const height = arena?.clientHeight || 420;
      const bodies = bodiesRef.current;
      const activeDrag = dragRef.current;

      for (const b of bodies) {
        if (activeDrag && activeDrag.name === b.name) continue;
        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vrot * dt;
        b.vx *= 0.992;
        b.vrot *= 0.975;

        if (b.x - b.r < 6) {
          b.x = 6 + b.r;
          b.vx = Math.abs(b.vx) * WALL_BOUNCE;
          b.vrot += b.vy * 0.1;
        } else if (b.x + b.r > width - 6) {
          b.x = width - 6 - b.r;
          b.vx = -Math.abs(b.vx) * WALL_BOUNCE;
          b.vrot -= b.vy * 0.1;
        }

        if (b.y + b.r > height - 6) {
          b.y = height - 6 - b.r;
          if (Math.abs(b.vy) < 40) {
            b.vy = 0;
            b.vx *= 0.88;
            b.vrot *= 0.82;
          } else {
            b.vy = -Math.abs(b.vy) * WALL_BOUNCE;
          }
        } else if (b.y - b.r < 6) {
          b.y = 6 + b.r;
          b.vy = Math.abs(b.vy) * WALL_BOUNCE;
        }
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = a.r + b.r + 2;
            if (distSq > 0.0001 && distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.5;
              const aDragged = activeDrag?.name === a.name;
              const bDragged = activeDrag?.name === b.name;
              if (!aDragged) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (!bDragged) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -(1 + DAMPING * 0.45) * velAlongNormal * 0.5;
                if (!aDragged) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (!bDragged) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
      }

      applyTransforms();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [seedBodies]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>, skill: SkillCardItem) => {
    const arena = arenaRef.current;
    const body = bodiesRef.current.find((b) => b.name === skill.name);
    if (!arena || !body) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current = {
      name: skill.name,
      offsetX: body.x - px,
      offsetY: body.y - py,
      lastX: px,
      lastY: py,
      lastTime: performance.now(),
    };
    setSelectedSkill(skill);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;
    if (!drag || !arena) return;
    const body = bodiesRef.current.find((b) => b.name === drag.name);
    if (!body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime) / 1000;

    body.x = Math.max(body.r + 4, Math.min(rect.width - body.r - 4, px + drag.offsetX));
    body.y = Math.max(body.r + 4, Math.min(rect.height - body.r - 4, py + drag.offsetY));
    body.vx = ((px - drag.lastX) / dt) * 0.55;
    body.vy = ((py - drag.lastY) / dt) * 0.55;
    body.vrot = body.vx * 0.14;

    drag.lastX = px;
    drag.lastY = py;
    drag.lastTime = now;
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="5"
          title="Tech Stack"
          note="go on, throw one"
          tint="yellow"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {skillFilterCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedSkill(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  isSelected
                    ? 'bg-[var(--ink-primary)] text-[var(--card-bg)] border-[var(--ink-primary)]'
                    : 'bg-[var(--card-bg)] text-[var(--ink-secondary)] border-[var(--card-border)]/35 hover:border-[var(--card-border)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive Physics Sandbox with Authentic Logos */}
        <div
          ref={arenaRef}
          className="relative w-full h-[380px] sm:h-[420px] rounded-2xl border-2 border-dashed border-[var(--card-border)] bg-[var(--card-bg)]/60 overflow-hidden select-none touch-none mb-10"
        >
          <div className="pointer-events-none absolute top-3.5 left-4 z-10 flex flex-wrap items-center gap-3">
            <span className="font-script text-xl font-bold text-[var(--accent-sage-dark)]">
              grab one &amp; throw it
            </span>
            {selectedSkill && (
              <span className="hidden sm:inline-block px-3 py-0.5 rounded-full bg-[var(--accent-mint)] text-xs font-mono text-[var(--ink-primary)] border border-[var(--card-border)]/25">
                {selectedSkill.name} — {selectedSkill.category}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleShake}
            className="absolute top-3.5 right-4 z-20 inline-flex items-center gap-1 font-script text-xl font-bold text-[var(--accent-sage-dark)] hover:scale-105 active:scale-95 transition-transform"
          >
            shake <RotateCcw size={15} />
          </button>

          {sandboxSkills.map((skill) => {
            const ring = techAccentColors[skill.name] || '#0f766e';
            return (
              <div
                key={skill.name}
                ref={(el) => {
                  bodyElsRef.current[skill.name] = el;
                }}
                onPointerDown={(e) => onPointerDown(e, skill)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                title={`${skill.name} — ${skill.usage}`}
                className="absolute top-0 left-0 rounded-full flex flex-col items-center justify-center text-center cursor-grab active:cursor-grabbing shadow-[0_4px_12px_rgba(37,39,36,0.1)] will-change-transform"
                style={{
                  width: RADIUS * 2,
                  height: RADIUS * 2,
                  backgroundColor: '#ffffff',
                  border: `2.5px dashed ${ring}`,
                }}
              >
                <TechLogo name={skill.name} size={23} />
                <span className="text-[9px] leading-tight font-bold text-[#1e293b] px-1 mt-1 truncate max-w-[60px]">
                  {compactLabel(skill.name)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Rich Visual Technology Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleSkills.map((skill, idx) => {
            const accent = techAccentColors[skill.name] || '#0f766e';
            return (
              <motion.article
                key={`${skill.category}-${skill.name}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.32,
                  delay: (idx % 8) * 0.025,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl border-2 border-[var(--card-border)]/80 bg-[var(--card-bg)] p-4 flex flex-col gap-2.5 shadow-[3px_3px_0_0_rgba(74,120,112,0.16)] hover:-translate-y-1 hover:border-[var(--accent-teal)] hover:shadow-[4px_6px_0_0_rgba(15,118,110,0.22)] transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                    style={{
                      boxShadow: `0 2px 10px ${accent}20`,
                    }}
                  >
                    <TechLogo name={skill.name} size={24} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading-theme text-sm font-bold text-[var(--ink-primary)] truncate">
                      {skill.name}
                    </h3>
                    <p
                      className="font-mono text-[10px] font-semibold truncate"
                      style={{ color: accent }}
                    >
                      {skill.category}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {skill.usage}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
