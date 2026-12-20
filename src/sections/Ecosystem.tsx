import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import {
  ecosystemLayers,
  ecosystemProjects,
  ecosystemTechNodes,
} from '../data/ecosystem';
import { TechLogo } from '../components/TechLogo';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

interface CurvePath {
  key: string;
  projectId: string;
  techId: string;
  d: string;
  color: string;
}

export const Ecosystem: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const projectRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const techRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [selectedTechId, setSelectedTechId] = useState<string | null>(null);
  const [paths, setPaths] = useState<CurvePath[]>([]);

  const activeProjectId = hoveredProjectId || selectedProjectId;

  const activeProject = useMemo(
    () => ecosystemProjects.find((p) => p.id === (selectedProjectId || hoveredProjectId)) || null,
    [selectedProjectId, hoveredProjectId]
  );

  const activeTech = useMemo(
    () => ecosystemTechNodes.find((t) => t.id === selectedTechId) || null,
    [selectedTechId]
  );

  // Projects that use the currently selected technology
  const projectsUsingSelectedTech = useMemo(() => {
    if (!selectedTechId) return [];
    return ecosystemProjects.filter((p) => p.techIds.includes(selectedTechId));
  }, [selectedTechId]);

  const computePaths = useCallback(() => {
    const container = mapRef.current;
    if (!container) return;
    // Skip SVG overlay drawing on narrow mobile stacked view
    if (window.innerWidth < 1024) {
      setPaths([]);
      return;
    }

    const baseRect = container.getBoundingClientRect();
    const nextPaths: CurvePath[] = [];

    for (const proj of ecosystemProjects) {
      const pEl = projectRefs.current[proj.id];
      if (!pEl) continue;
      const pRect = pEl.getBoundingClientRect();
      const x1 = pRect.right - baseRect.left;
      const y1 = pRect.top + pRect.height / 2 - baseRect.top;

      for (const techId of proj.techIds) {
        const tEl = techRefs.current[techId];
        if (!tEl) continue;
        const tRect = tEl.getBoundingClientRect();
        const x2 = tRect.left - baseRect.left;
        const y2 = tRect.top + tRect.height / 2 - baseRect.top;
        const dx = Math.max(40, (x2 - x1) * 0.45);
        const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

        nextPaths.push({
          key: `${proj.id}->${techId}`,
          projectId: proj.id,
          techId,
          d,
          color: proj.accent,
        });
      }
    }

    setPaths(nextPaths);
  }, []);

  useEffect(() => {
    computePaths();
    const container = mapRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      computePaths();
    });
    ro.observe(container);
    window.addEventListener('resize', computePaths);

    const timer = window.setTimeout(computePaths, 250);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computePaths);
      window.clearTimeout(timer);
    };
  }, [computePaths]);

  const handleReset = () => {
    setSelectedProjectId(null);
    setHoveredProjectId(null);
    setSelectedTechId(null);
  };

  const handleProjectClick = (id: string) => {
    setSelectedTechId(null);
    setSelectedProjectId((prev) => (prev === id ? null : id));
  };

  const handleTechClick = (id: string) => {
    setSelectedProjectId(null);
    setHoveredProjectId(null);
    setSelectedTechId((prev) => (prev === id ? null : id));
  };

  const isTechHighlighted = (techId: string) => {
    if (activeProjectId) {
      const proj = ecosystemProjects.find((p) => p.id === activeProjectId);
      return !!proj?.techIds.includes(techId);
    }
    if (selectedTechId) return selectedTechId === techId;
    return true;
  };

  const isProjectHighlighted = (projId: string) => {
    if (activeProjectId) return activeProjectId === projId;
    if (selectedTechId) {
      const proj = ecosystemProjects.find((p) => p.id === projId);
      return !!proj?.techIds.includes(selectedTechId);
    }
    return true;
  };

  const hasFilter = Boolean(activeProjectId || selectedTechId);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="relative py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="3"
          title="Inside My Development Ecosystem"
          note="interactive architecture map"
          tint="mint"
        />

        {/* Subtitle & Controls Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="text-base sm:text-lg font-medium text-[var(--ink-primary)]">
              Explore how I connect technologies, build applications and bring ideas to life.
            </p>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
              Hover or select any project to trace its exact technology stack. Click any technology
              node to see how I used it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#skills"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-sage)] hover:bg-[var(--accent-sage-dark)] text-white text-xs font-semibold border border-[var(--card-border)] transition-colors whitespace-nowrap"
            >
              <Sparkles size={13} />
              Explore My Tech Stack
            </a>

            <button
              type="button"
              onClick={handleReset}
              disabled={!hasFilter}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap ${
                hasFilter
                  ? 'bg-[var(--card-bg)] border-[var(--card-border)] text-[var(--ink-primary)] hover:bg-[var(--accent-yellow)]/60'
                  : 'bg-[var(--card-bg)]/50 border-[var(--card-border)]/25 text-[var(--ink-muted)] cursor-default'
              }`}
            >
              <RotateCcw size={13} />
              Reset View
            </button>
          </div>
        </div>

        {/* Interactive Legend */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[var(--ink-secondary)] mb-5">
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm border-2 border-[var(--card-border)] bg-[#e0f2fe]" />
            Individual Project
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm border-2 border-[var(--card-border)] bg-[#ccfbf1]" />
            Team Project (Infosys)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-full border border-[var(--accent-sage)] bg-white" />
            Technology Node
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[var(--accent-teal)]" />
            Active Connection
          </span>
        </div>

        {/* Main Architecture Canvas */}
        <div className="ink-card rounded-2xl p-5 sm:p-7 relative overflow-hidden">
          <span aria-hidden="true" className="masking-tape -top-2.5 left-10 -rotate-2" />

          <div
            ref={mapRef}
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Dynamic SVG Connectors Layer (Desktop) */}
            <svg
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            >
              {paths.map((p) => {
                const isActive = activeProjectId
                  ? p.projectId === activeProjectId
                  : selectedTechId
                    ? p.techId === selectedTechId
                    : false;
                const dimmed = hasFilter && !isActive;

                return (
                  <path
                    key={p.key}
                    d={p.d}
                    fill="none"
                    stroke={isActive ? p.color : 'rgba(74, 120, 112, 0.22)'}
                    strokeWidth={isActive ? 2.4 : 1.1}
                    strokeDasharray={isActive ? '6 4' : undefined}
                    opacity={dimmed ? 0.08 : isActive ? 0.92 : 0.45}
                    className={isActive ? 'animate-flow-dash' : 'transition-opacity duration-200'}
                  />
                );
              })}
            </svg>

            {/* Left Column: 4 Prominent Project Nodes */}
            <div className="lg:col-span-4 relative z-10 flex flex-col gap-4 lg:justify-between lg:h-full py-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-sage-dark)] lg:mb-1">
                Projects (4 Builds)
              </p>

              {ecosystemProjects.map((proj) => {
                const active = activeProjectId === proj.id;
                const highlighted = isProjectHighlighted(proj.id);

                return (
                  <button
                    key={proj.id}
                    ref={(el) => {
                      projectRefs.current[proj.id] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredProjectId(proj.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                    onClick={() => handleProjectClick(proj.id)}
                    className={`w-full text-left rounded-xl p-4 border-2 transition-all duration-200 ${
                      active
                        ? 'scale-[1.015] shadow-[0_0_0_3px_rgba(15,118,110,0.22)]'
                        : 'hover:-translate-y-0.5'
                    }`}
                    style={{
                      backgroundColor: active ? proj.softBg : 'var(--card-bg)',
                      borderColor: active ? proj.accent : 'var(--card-border)',
                      opacity: highlighted ? 1 : 0.35,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: proj.softBg,
                          color: proj.accent,
                        }}
                      >
                        {proj.scope === 'Team' ? 'Team · Infosys 7.0' : 'Individual'}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                        {proj.techIds.length} nodes
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading-theme text-lg font-bold text-[var(--ink-primary)]">
                        {proj.name}
                      </span>
                      <ArrowRight
                        size={15}
                        style={{ color: proj.accent }}
                        className={`transition-transform ${active ? 'translate-x-0.5' : ''}`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: 6 Organized Technology Category Layers */}
            <div className="lg:col-span-8 relative z-10 space-y-4">
              {ecosystemLayers.map((layer) => {
                const layerTechs = ecosystemTechNodes.filter(
                  (t) => t.layer === layer.key
                );
                return (
                  <div
                    key={layer.key}
                    className="rounded-xl border border-dashed p-3.5"
                    style={{
                      borderColor: layer.border,
                      backgroundColor: `${layer.softBg}45`,
                    }}
                  >
                    <p
                      className="font-mono text-[10px] font-bold uppercase tracking-wider mb-2.5"
                      style={{ color: layer.accent }}
                    >
                      {layer.title}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {layerTechs.map((tech) => {
                        const highlighted = isTechHighlighted(tech.id);
                        const isSelected = selectedTechId === tech.id;

                        return (
                          <button
                            key={tech.id}
                            ref={(el) => {
                              techRefs.current[tech.id] = el;
                            }}
                            type="button"
                            onClick={() => handleTechClick(tech.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border text-xs font-semibold text-[#1e293b] transition-all duration-200 ${
                              isSelected
                                ? 'ring-2 ring-[var(--accent-teal)] border-[var(--accent-teal)] scale-[1.03]'
                                : highlighted && hasFilter
                                  ? 'border-[var(--accent-teal)] shadow-sm'
                                  : 'border-slate-300/80 hover:border-[var(--accent-sage)]'
                            }`}
                            style={{
                              opacity: highlighted ? 1 : 0.28,
                            }}
                          >
                            <TechLogo name={tech.name} size={15} />
                            <span className="whitespace-nowrap">{tech.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic Selection Inspector Bar */}
          <AnimatePresence mode="wait">
            {activeProject && (
              <motion.div
                key={`proj-${activeProject.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="mt-6 pt-5 border-t-2 border-dashed border-[var(--card-border)]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: activeProject.accent }}>
                    {activeProject.name} · {activeProject.scopeLabel}
                  </p>
                  <p className="text-sm text-[var(--ink-secondary)] max-w-2xl">
                    {activeProject.summary}
                  </p>
                  <p className="text-xs font-mono text-[var(--ink-muted)] mt-2">
                    Connected:{' '}
                    {activeProject.techIds
                      .map((id) => ecosystemTechNodes.find((t) => t.id === id)?.name)
                      .filter(Boolean)
                      .join(' → ')}
                  </p>
                </div>

                <a
                  href={`#project-${activeProject.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-[var(--card-border)] bg-[var(--accent-yellow)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 hover:-translate-y-0.5 transition-transform"
                >
                  Open Project Card
                  <ArrowDownRight size={14} />
                </a>
              </motion.div>
            )}

            {!activeProject && activeTech && (
              <motion.div
                key={`tech-${activeTech.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="mt-6 pt-5 border-t-2 border-dashed border-[var(--card-border)]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-300 flex items-center justify-center shrink-0">
                    <TechLogo name={activeTech.name} size={22} />
                  </div>
                  <div>
                    <p className="font-heading-theme text-base font-bold text-[var(--ink-primary)]">
                      {activeTech.name}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                      {activeTech.usage}
                    </p>
                    {projectsUsingSelectedTech.length > 0 && (
                      <p className="text-xs font-mono text-[var(--accent-sage-dark)] mt-1.5">
                        Used in:{' '}
                        {projectsUsingSelectedTech.map((p) => p.name).join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {!activeProject && !activeTech && (
              <motion.div
                key="default-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-6 pt-4 border-t border-dashed border-[var(--card-border)]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]"
              >
                <span>
                  Click any project on the left to highlight its complete technology path, or click
                  a logo node to read how I used it.
                </span>
                <span className="font-mono text-[var(--accent-sage-dark)]">
                  4 Projects · 6 Layers · Real Connections
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
