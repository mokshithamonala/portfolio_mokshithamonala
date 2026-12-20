import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t-2 border-dashed border-[var(--card-border)]/25 py-10 px-5 sm:px-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-heading-theme text-lg font-bold text-[var(--ink-primary)]">
            {personalInfo.name}
          </p>
          <p className="text-xs font-mono text-[var(--ink-muted)] mt-0.5 tabular-nums">
            B.Tech CSE ({personalInfo.graduationPeriod}) · {personalInfo.university}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full border border-[var(--card-border)]/40 bg-[var(--card-bg)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--accent-mint)]/60 transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full border border-[var(--card-border)]/40 bg-[var(--card-bg)] flex items-center justify-center text-[#0a66c2] hover:bg-[var(--accent-lavender)]/60 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full border border-[var(--card-border)]/40 bg-[var(--card-bg)] flex items-center justify-center text-[var(--accent-sage-dark)] hover:bg-[var(--accent-yellow)]/60 transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--card-border)]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <p>© Sai Mokshitha Monala. All rights reserved.</p>
        <p>Resume available upon request.</p>
      </div>
    </footer>
  );
};
