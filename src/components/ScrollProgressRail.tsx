import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Map scroll progress 0 -> 1 to a top% position inside the viewport rail
  const dotTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-hidden="false"
      className="fixed right-3 sm:right-5 top-20 bottom-6 z-40 pointer-events-none flex flex-col items-center justify-between"
    >
      {/* Vertical dotted/solid rail with moving dot traveling down on scroll */}
      <div className="relative flex-1 w-6 flex justify-center my-2">
        <div
          className="absolute top-0 bottom-0 w-px border-l border-dashed"
          style={{ borderColor: 'var(--rail-color)' }}
        />
        <motion.div
          style={{ scaleY: smoothProgress, backgroundColor: 'var(--accent-sage)' }}
          className="absolute top-0 bottom-0 w-[2px] origin-top rounded-full opacity-80"
        />
        <motion.div
          style={{ top: dotTop }}
          className="absolute -translate-y-1/2 flex flex-col items-center pointer-events-auto"
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-11 h-12 rounded-xl border-2 border-[var(--card-border)] bg-[var(--card-bg)] shadow-[2px_2px_0_0_rgba(74,120,112,0.2)] hover:-translate-y-0.5 transition-transform flex flex-col items-center justify-center gap-0.5 group"
          >
            <span
              className="w-2.5 h-2.5 rounded-full absolute -top-1.5 border-2 border-[var(--card-bg)]"
              style={{ backgroundColor: 'var(--rail-dot)' }}
            />
            <ArrowUp
              size={14}
              className="text-[var(--accent-sage)] group-hover:scale-110 transition-transform"
            />
            <span className="text-[10px] font-mono leading-none text-[var(--accent-sage)] font-semibold">
              top
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

/**
 * Left-side scroll-linked vertical line with traveling dot for individual sections.
 */
export const SectionScrollRail: React.FC<{
  targetRef: React.RefObject<HTMLElement | null>;
}> = ({ targetRef }) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 75%', 'end 30%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 26 });
  const dotY = useTransform(smooth, [0, 1], ['0%', '100%']);

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block absolute left-3 xl:left-5 top-10 bottom-10 w-4 pointer-events-none"
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
        style={{ backgroundColor: 'var(--rail-color)' }}
      />
      <motion.div
        style={{ scaleY: smooth, backgroundColor: 'var(--accent-sage)' }}
        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] origin-top"
      />
      <motion.span
        style={{ top: dotY }}
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[var(--accent-sage)] bg-[var(--bg-page)] shadow-sm"
      />
    </div>
  );
};
