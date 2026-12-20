import React from 'react';
import { motion } from 'framer-motion';

interface SectionRibbonProps {
  number: string;
  title: string;
  note?: string;
  tint: 'mint' | 'lavender' | 'peach' | 'yellow';
}

const tintVars: Record<SectionRibbonProps['tint'], string> = {
  mint: 'var(--accent-mint)',
  lavender: 'var(--accent-lavender)',
  peach: 'var(--accent-peach)',
  yellow: 'var(--accent-yellow)',
};

export const SectionRibbon: React.FC<SectionRibbonProps> = ({
  number,
  title,
  note,
  tint,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4 mb-10 sm:mb-12"
      style={{ backgroundColor: tintVars[tint] }}
    >
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-[var(--card-border)] text-[var(--card-bg)] font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
          {number}
        </span>
        <h2 className="font-heading-theme text-xl sm:text-2xl font-bold tracking-wide text-[var(--ink-primary)] uppercase">
          {title}
        </h2>
      </div>
      {note && (
        <span className="hidden sm:inline-block font-script text-lg sm:text-xl font-semibold text-[var(--accent-sage-dark)] whitespace-nowrap">
          {note}
        </span>
      )}
    </motion.div>
  );
};
