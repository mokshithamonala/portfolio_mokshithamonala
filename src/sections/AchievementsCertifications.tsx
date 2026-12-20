import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { achievementsList } from '../data/achievements';
import { certificationsList } from '../data/certifications';
import { SectionRibbon } from '../components/SectionRibbon';
import { SectionScrollRail } from '../components/ScrollProgressRail';

export const AchievementsCertifications: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionScrollRail targetRef={sectionRef} />

      <div className="lg:pl-8">
        <SectionRibbon
          number="6"
          title="Awards & Certs"
          note="verified milestones & credentials"
          tint="lavender"
        />

        {/* Achievements — strictly NO duplicate profile photograph here */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {achievementsList.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="ink-card rounded-2xl p-5 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="w-9 h-9 rounded-full border border-[var(--card-border)] flex items-center justify-center text-[var(--accent-sage-dark)] shrink-0"
                  style={{ backgroundColor: 'var(--accent-yellow)' }}
                >
                  <Award size={17} />
                </span>
                <span className="text-[11px] font-mono text-[var(--ink-muted)] text-right">
                  {item.roleLabel}
                </span>
              </div>
              <h3 className="font-heading-theme text-base font-bold text-[var(--ink-primary)] leading-snug mb-1">
                {item.title}
              </h3>
              <p className="text-xs font-semibold text-[var(--accent-sage-dark)] mb-2">
                {item.organization}
              </p>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mt-auto">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Technical Certifications */}
        <div className="flex items-center gap-2 mb-5">
          <ShieldCheck size={18} className="text-[var(--accent-sage-dark)]" />
          <h3 className="font-heading-theme text-lg font-bold text-[var(--ink-primary)]">
            Certifications
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificationsList.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl border-2 border-dashed border-[var(--card-border)]/50 bg-[var(--card-bg)] p-4"
            >
              <p className="font-mono text-[11px] text-[var(--accent-sage-dark)] font-semibold mb-1">
                {cert.issuer} · {cert.category}
              </p>
              <p className="font-heading-theme text-sm font-bold text-[var(--ink-primary)]">
                {cert.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
