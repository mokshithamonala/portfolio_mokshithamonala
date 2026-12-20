import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16 px-5 sm:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="ink-card rounded-2xl p-6 sm:p-9 relative"
      >
        <span aria-hidden="true" className="masking-tape -top-3 left-8 -rotate-3" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage-dark)] mb-2">
              About Me
            </p>
            <h2 className="font-heading-theme text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] leading-tight mb-3">
              Curiosity, clean architecture &amp; collaborative building.
            </h2>
            <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              {personalInfo.degree} · {personalInfo.university} ({personalInfo.graduationPeriod})
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {personalInfo.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="pt-4 border-t border-dashed border-[var(--card-border)]/20 flex flex-wrap gap-2">
              {personalInfo.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--card-border)]/25 bg-[var(--accent-mint)]/35 text-[var(--ink-primary)]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
