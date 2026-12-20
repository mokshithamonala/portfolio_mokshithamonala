import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { developmentJourney } from '../data/ecosystem';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

export const Journey: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-14 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="4"
          title="Development Journey"
          note="how it all came together"
          tint="peach"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {developmentJourney.map((milestone, idx) => (
            <motion.article
              key={milestone.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="ink-card rounded-xl p-5 flex items-start gap-4"
            >
              <span
                className="w-9 h-9 rounded-full border-2 border-[var(--card-border)] flex items-center justify-center font-mono text-xs font-bold text-[var(--accent-sage-dark)] shrink-0 tabular-nums"
                style={{
                  backgroundColor:
                    idx % 3 === 0
                      ? 'var(--accent-mint)'
                      : idx % 3 === 1
                        ? 'var(--accent-lavender)'
                        : 'var(--accent-yellow)',
                }}
              >
                {milestone.step}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading-theme text-base font-bold text-[var(--ink-primary)] leading-snug">
                    {milestone.title}
                  </h3>
                  {milestone.period && (
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-sage-dark)] tabular-nums">
                      ({milestone.period})
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1 leading-relaxed">
                  {milestone.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
