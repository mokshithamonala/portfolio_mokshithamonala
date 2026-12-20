import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { SectionRibbon } from '../components/SectionRibbon';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="lg:pl-8">
        <SectionRibbon
          number="7"
          title="Education"
          note="academic track · 2024–2028"
          tint="mint"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationList.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="ink-card rounded-2xl p-6 flex flex-col relative"
            >
              {edu.highlight && (
                <span aria-hidden="true" className="masking-tape -top-2.5 right-6 rotate-6" />
              )}

              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-dashed border-[var(--card-border)]/25">
                <GraduationCap size={18} className="text-[var(--accent-sage-dark)]" />
                <span className="font-mono text-xs font-semibold text-[var(--accent-sage-dark)] tabular-nums">
                  {edu.period}
                </span>
              </div>

              <h3 className="font-heading-theme text-lg font-bold text-[var(--ink-primary)] leading-snug mb-1">
                {edu.degree}
              </h3>
              <p className="text-sm font-semibold text-[var(--accent-sage-dark)] mb-3">
                {edu.institution}
              </p>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mt-auto">
                {edu.details}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
