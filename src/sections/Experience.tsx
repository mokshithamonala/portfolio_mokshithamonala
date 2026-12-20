import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { experiences } from '../data/experience';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="1"
          title="Work & Leadership"
          note="internships, community & open source"
          tint="peach"
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="ink-card rounded-2xl p-6 sm:p-7 relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-4">
                  {/* Monogram slot for Prachurya Tech Community until official logo is uploaded */}
                  {exp.hasPrachuryaMark && (
                    <div
                      title="Prachurya Tech Community"
                      className="w-12 h-12 rounded-xl border-2 border-[var(--card-border)] flex items-center justify-center font-heading-theme font-bold text-2xl text-[var(--accent-sage-dark)] shrink-0"
                      style={{ backgroundColor: 'var(--accent-mint)' }}
                    >
                      P
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="ribbon-tag">{exp.type}</span>
                      <span className="text-xs font-mono text-[var(--ink-muted)]">
                        {exp.organization}
                      </span>
                    </div>
                    <h3 className="font-heading-theme text-xl sm:text-2xl font-bold text-[var(--accent-sage-dark)]">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                </div>

                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-sage-dark)] hand-underline whitespace-nowrap shrink-0"
                  >
                    Program site <ArrowUpRight size={13} />
                  </a>
                )}
              </div>

              {exp.projectLabel && (
                <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)] mb-3">
                  <span className="marker-yellow">{exp.projectLabel}</span>
                </p>
              )}

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-4">
                {exp.description}
              </p>

              <ul className="space-y-1.5 mb-4">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-secondary)]"
                  >
                    <Check
                      size={14}
                      className="text-[var(--accent-sage)] shrink-0 mt-1"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.techStack && exp.techStack.length > 0 && (
                <div className="pt-3 border-t border-dashed border-[var(--card-border)]/20 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[var(--card-border)]/30 bg-[var(--bg-page)] text-[var(--ink-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
