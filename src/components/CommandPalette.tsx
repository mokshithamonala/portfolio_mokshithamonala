import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Copy,
  Mail,
  Briefcase,
  Layers,
  Award,
  Code2,
  GraduationCap,
  GitBranch,
  X,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
}) => {
  const [query, setQuery] = useState('');
  const [copiedNotice, setCopiedNotice] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setCopiedNotice('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions: ActionItem[] = [
    {
      id: 'work',
      label: 'Jump to Work & Leadership',
      hint: 'Experience',
      icon: <Briefcase size={16} />,
      run: () => jumpTo('experience'),
    },
    {
      id: 'projects',
      label: 'Jump to Projects',
      hint: 'QuickShow · SmartRoutes · AgriVoice AI · AIAdvisory',
      icon: <Code2 size={16} />,
      run: () => jumpTo('projects'),
    },
    {
      id: 'ecosystem',
      label: 'Inside My Development Ecosystem',
      hint: 'Interactive Map',
      icon: <GitBranch size={16} />,
      run: () => jumpTo('ecosystem'),
    },
    {
      id: 'journey',
      label: 'Visual Development Journey',
      hint: '10 Milestones',
      icon: <GitBranch size={16} />,
      run: () => jumpTo('journey'),
    },
    {
      id: 'stack',
      label: 'Jump to Tech Stack',
      hint: 'Logos & Sandbox',
      icon: <Layers size={16} />,
      run: () => jumpTo('skills'),
    },
    {
      id: 'awards',
      label: 'Jump to Awards & Certifications',
      hint: 'Credentials',
      icon: <Award size={16} />,
      run: () => jumpTo('achievements'),
    },
    {
      id: 'education',
      label: 'Jump to Education (2024–2028)',
      hint: 'Amrita Vishwa Vidyapeetham',
      icon: <GraduationCap size={16} />,
      run: () => jumpTo('education'),
    },
    {
      id: 'contact',
      label: 'Jump to Contact Form',
      hint: 'Email & Socials',
      icon: <Mail size={16} />,
      run: () => jumpTo('contact'),
    },
    {
      id: 'copy-email',
      label: 'Copy Email Address',
      hint: personalInfo.email,
      icon: <Copy size={16} />,
      run: () => {
        navigator.clipboard.writeText(personalInfo.email);
        setCopiedNotice('Email copied to clipboard.');
        window.setTimeout(onClose, 700);
      },
    },
    {
      id: 'resume',
      label: 'Request Resume',
      hint: 'Available upon request',
      icon: <Mail size={16} />,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      hint: '@mokshithamonala',
      icon: <ArrowUpRight size={16} />,
      run: () => {
        window.open(personalInfo.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      hint: 'in/mokshitha-monala',
      icon: <ArrowUpRight size={16} />,
      run: () => {
        window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[14vh] px-4 bg-black/40 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl ink-card overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-[var(--card-border)]/15">
              <Search size={18} className="text-[var(--accent-sage)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, ecosystem map, or copy email..."
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X size={16} />
              </button>
            </div>

            {copiedNotice ? (
              <div className="p-6 text-center text-sm font-semibold text-[var(--accent-sage)]">
                {copiedNotice}
              </div>
            ) : (
              <ul className="max-h-80 overflow-y-auto p-2 space-y-0.5">
                {filtered.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-[var(--ink-muted)]">
                    No matching action found.
                  </li>
                ) : (
                  filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.run}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[var(--accent-mint)]/60 transition-colors"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink-primary)]">
                          <span className="text-[var(--accent-sage)]">{item.icon}</span>
                          {item.label}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--ink-muted)] truncate max-w-[160px]">
                          {item.hint}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
