import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ArrowUpRight,
  Github,
  Server,
  Code2,
  Check,
} from 'lucide-react';
import { projects, Project } from '../data/projects';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

const domainTags: Record<string, string> = {
  quickshow: 'FULL-STACK',
  smartroutes: '3D & AI MAPS',
  'agrivoice-ai': 'VOICE AI',
  aiadvisory: 'RAG · PWA',
};

const highlightLines: Record<string, string> = {
  quickshow: 'Movie discovery · TMDB API · Clerk Auth · Inngest workflows · Ticket booking',
  smartroutes: '3D Digital Twin · Gemini AI · OSRM + Overpass + Nominatim · Convex backend',
  'agrivoice-ai': 'Individual project · 5 languages · Gnani Prisma V3.0 + Timbre · ~6–7s voice response',
  aiadvisory: 'Infosys team internship · 5 languages · LangChain + ChromaDB RAG · FastAPI + PWA',
};

const ProjectCover: React.FC<{ project: Project }> = ({ project }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--accent-mint)]/30 p-6 text-center">
        <Code2 size={28} className="text-[var(--accent-sage)] mb-2" />
        <p className="font-heading-theme font-bold text-lg text-[var(--ink-primary)]">
          {project.title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
};

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openDeepDive, setOpenDeepDive] = useState<Record<string, boolean>>({});

  const toggleDeepDive = (id: string) => {
    setOpenDeepDive((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="2"
          title="Projects"
          note="click one, explore it"
          tint="lavender"
        />

        <div className="space-y-16 sm:space-y-24">
          {projects.map((project, index) => {
            const imageOnLeft = index % 2 === 0;
            const isExpanded = !!openDeepDive[project.id];

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Taped Framed Screenshot */}
                <div
                  className={`lg:col-span-6 relative pt-2 ${
                    imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="masking-tape -top-2 -left-2 -rotate-[26deg]"
                  />
                  <span
                    aria-hidden="true"
                    className="masking-tape -top-2 -right-2 rotate-[26deg]"
                  />

                  <a
                    href={project.primaryCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — ${project.primaryCardLabel}`}
                    className="group block ink-card-lavender rounded-xl overflow-hidden aspect-[16/10] bg-slate-950"
                  >
                    <ProjectCover project={project} />
                  </a>
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Yellow ribbon tag + mint category tag */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="ribbon-tag">
                      {project.scope === 'Team'
                        ? 'Team · Infosys Springboard 7.0'
                        : 'Individual Project'}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wide text-[var(--accent-sage-dark)]"
                      style={{ backgroundColor: 'var(--accent-mint)' }}
                    >
                      {domainTags[project.id] || project.scope}
                    </span>
                  </div>

                  {/* Project Title */}
                  <a
                    href={project.primaryCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/title inline-block"
                  >
                    <h3 className="font-heading-theme text-2xl sm:text-3xl font-bold text-[var(--accent-sage-dark)] group-hover/title:underline decoration-2 underline-offset-4">
                      {project.title}
                    </h3>
                  </a>
                  <p className="text-xs font-mono text-[var(--ink-muted)] mt-1 mb-3">
                    {project.index} · {project.subtitle}
                  </p>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] mb-4">
                    {project.description}
                  </p>

                  {/* Mint-highlighted summary strip */}
                  <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)] leading-relaxed mb-5">
                    <span className="marker-mint">
                      {highlightLines[project.id]}
                    </span>
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--card-bg)] border border-[var(--card-border)]/35 text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expandable DEEP DIVE box */}
                  <div className="rounded-lg border-2 border-[var(--card-border)] bg-[var(--card-bg)] shadow-[3px_3px_0_0_#d8cff7] overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => toggleDeepDive(project.id)}
                      aria-expanded={isExpanded}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-mono font-semibold tracking-wider uppercase text-[var(--ink-primary)] hover:bg-[var(--accent-lavender)]/35 transition-colors"
                    >
                      <span>Deep Dive</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden border-t border-dashed border-[var(--card-border)]/25"
                        >
                          <ul className="p-4 space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <Check
                                  size={14}
                                  className="text-[var(--accent-sage)] shrink-0 mt-1"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Direct action links */}
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-sage)] hover:bg-[var(--accent-sage-dark)] text-white text-xs font-semibold border border-[var(--card-border)] transition-colors"
                      >
                        Live Demo <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--card-bg)] hover:bg-[var(--accent-mint)]/50 text-[var(--ink-primary)] text-xs font-semibold border border-[var(--card-border)] transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                    {project.backendUrl && (
                      <a
                        href={project.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--card-bg)] hover:bg-[var(--accent-yellow)]/60 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] text-xs font-medium border border-[var(--card-border)]/45 transition-colors"
                      >
                        <Server size={13} /> Backend API
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
