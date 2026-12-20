import React, { useEffect } from 'react';
import { X, Mail, Linkedin, Lock, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';

export const ResumeModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ink-card rounded-2xl max-w-md w-full p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume request dialog"
              className="absolute top-4 right-4 p-2 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--accent-mint)]/50 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl border-2 border-[var(--card-border)] flex items-center justify-center text-[var(--accent-sage-dark)] shrink-0"
                style={{ backgroundColor: 'var(--accent-mint)' }}
              >
                <Lock size={18} />
              </div>
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-heading-theme text-lg font-bold text-[var(--ink-primary)]"
                >
                  Resume Upon Request
                </h3>
                <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                  {personalInfo.name} · 2024–2028
                </p>
              </div>
            </div>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
              For privacy, my resume is not publicly hosted here. Reach out directly via email or
              LinkedIn and I will gladly share the latest copy.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Sai%20Mokshitha%20Monala`}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--accent-sage)] hover:bg-[var(--accent-sage-dark)] text-white font-semibold text-sm transition-colors border-2 border-[var(--card-border)]"
              >
                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  Request via Email
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--card-bg)] border-2 border-[var(--card-border)] hover:bg-[var(--accent-lavender)]/40 text-[var(--ink-primary)] text-sm font-semibold transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Linkedin size={16} className="text-[var(--accent-sage)]" />
                  Connect on LinkedIn
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
