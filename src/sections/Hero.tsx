import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Terminal, Github, Linkedin, Check, RotateCcw } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import profileImg from '../assets/profile.jpg';

const blobStats = [
  {
    value: '2024–2028',
    caption: 'B.Tech CSE at Amrita Vishwa Vidyapeetham',
    bg: 'var(--accent-mint)',
    shape: 'blob-shape-1',
  },
  {
    value: '4 Builds',
    caption: 'QuickShow, SmartRoutes, AgriVoice AI & AIAdvisory',
    bg: 'var(--accent-lavender)',
    shape: 'blob-shape-2',
  },
  {
    value: '5 Languages',
    caption: 'Multilingual voice & RAG smart farming apps',
    bg: 'var(--accent-peach)',
    shape: 'blob-shape-3',
  },
  {
    value: 'Tech Lead',
    caption: 'Prachurya Tech Community · GSSoC ’26 Contributor',
    bg: 'var(--accent-yellow)',
    shape: 'blob-shape-4',
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC<{ onOpenCommandPalette: () => void }> = ({
  onOpenCommandPalette,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedApi, setCopiedApi] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyApi = () => {
    const profileJson = JSON.stringify(
      {
        name: personalInfo.name,
        headline: personalInfo.headline,
        education: `${personalInfo.degree}, ${personalInfo.university} (${personalInfo.graduationPeriod})`,
        github: personalInfo.github,
        linkedin: personalInfo.linkedin,
        resume: 'Available upon request',
      },
      null,
      2
    );
    navigator.clipboard.writeText(profileJson);
    setCopiedApi(true);
    window.setTimeout(() => setCopiedApi(false), 2200);
  };

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      {/* Top Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="font-heading-theme text-2xl sm:text-3xl text-[var(--ink-secondary)] mb-2"
          >
            Hi there! I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease }}
            className="font-heading-theme text-[clamp(2.35rem,4.7vw,3.9rem)] font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] mb-4"
          >
            <span className="marker-pill inline-block">Sai Mokshitha</span>{' '}
            <span className="inline-block">Monala</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease }}
            className="inline-block font-mono text-xs sm:text-sm tracking-[0.08em] uppercase text-[var(--ink-primary)] border-b-2 border-[var(--card-border)] pb-1 mb-6"
          >
            Notes · Tech Lead · Full Stack Developer · CSE ’28
          </motion.p>

          {/* Copy Email & API snippet chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease }}
            className="flex flex-wrap items-center gap-3 mb-7"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--card-bg)] border-[1.5px] border-[var(--card-border)] hover:bg-[var(--accent-mint)]/50 text-xs sm:text-sm text-[var(--ink-primary)] transition-colors"
            >
              <Mail size={15} className="text-[var(--ink-secondary)] shrink-0" />
              <span className="font-medium break-all">{personalInfo.email}</span>
              <span className="text-[var(--ink-muted)]">|</span>
              <span className="font-semibold text-[var(--accent-sage-dark)] inline-flex items-center gap-1 whitespace-nowrap">
                {copiedEmail ? (
                  <>
                    <Check size={13} /> Copied
                  </>
                ) : (
                  'Copy'
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyApi}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card-bg)] border-[1.5px] border-[var(--card-border)] hover:bg-[var(--accent-lavender)]/60 text-xs sm:text-sm text-[var(--ink-primary)] transition-colors"
            >
              <Terminal size={14} className="text-[var(--ink-secondary)] shrink-0" />
              <span className="font-mono text-xs">GET /api/mokshitha</span>
              <span className="text-[var(--ink-muted)]">|</span>
              <span className="font-semibold text-[var(--accent-sage-dark)] inline-flex items-center gap-1 whitespace-nowrap">
                {copiedApi ? (
                  <>
                    <Check size={13} /> Copied
                  </>
                ) : (
                  'Copy'
                )}
              </span>
            </button>
          </motion.div>

          {/* Polished Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="space-y-3.5 text-base sm:text-[1.05rem] leading-relaxed text-[var(--ink-secondary)] max-w-2xl mb-6"
          >
            <p>
              I&apos;m a Computer Science and Engineering student at{' '}
              <strong className="text-[var(--ink-primary)] font-semibold">
                Amrita Vishwa Vidyapeetham
              </strong>{' '}
              (2024–2028), passionate about building{' '}
              <span className="marker-mint text-[var(--ink-primary)] font-medium">
                practical software systems
              </span>
              , full-stack web applications,{' '}
              <span className="marker-yellow text-[var(--ink-primary)] font-medium">
                multilingual voice AI
              </span>{' '}
              and RAG-powered platforms.
            </p>

            <p>
              I serve as Tech Lead at{' '}
              <a href="#experience" className="hand-underline font-semibold text-[var(--ink-primary)]">
                Prachurya Tech Community
              </a>
              , completed the{' '}
              <a href="#experience" className="hand-underline font-semibold text-[var(--ink-primary)]">
                Infosys Springboard 7.0
              </a>{' '}
              Virtual Internship and contribute to{' '}
              <a href="#experience" className="hand-underline font-semibold text-[var(--ink-primary)]">
                GSSoC &apos;26
              </a>
              .
            </p>

            <p>
              I enjoy turning ideas into useful applications through software engineering, AI
              integration and collaborative development.{' '}
              <a href="#ecosystem" className="hand-underline font-semibold text-[var(--ink-primary)]">
                Explore my ecosystem
              </a>{' '}
              or{' '}
              <a href="#projects" className="hand-underline font-semibold text-[var(--ink-primary)]">
                see my projects
              </a>
              .
            </p>
          </motion.div>

          {/* Recruiter shortcut */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease }}
            className="flex flex-wrap items-center gap-2 text-sm text-[var(--ink-secondary)] mb-6"
          >
            <span>Recruiter? press</span>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1 group"
              aria-label="Open quick jump command palette"
            >
              <kbd className="px-2 py-0.5 text-xs font-mono font-semibold bg-[var(--card-bg)] border-[1.5px] border-[var(--card-border)] rounded-md shadow-[0_2px_0_0_var(--card-border)] group-hover:translate-y-px transition-transform">
                Ctrl
              </kbd>
              <kbd className="px-2 py-0.5 text-xs font-mono font-semibold bg-[var(--card-bg)] border-[1.5px] border-[var(--card-border)] rounded-md shadow-[0_2px_0_0_var(--card-border)] group-hover:translate-y-px transition-transform">
                K
              </kbd>
            </button>
            <span className="text-xs text-[var(--ink-muted)] ml-2">
              · Resume available upon request
            </span>
          </motion.div>

          {/* Square Social Icon Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease }}
            className="flex items-center gap-3"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-11 h-11 rounded-xl bg-[var(--card-bg)] border-2 border-[var(--card-border)] flex items-center justify-center text-[var(--ink-primary)] shadow-[2px_3px_0_0_rgba(43,45,41,0.18)] hover:-translate-y-0.5 transition-transform"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-11 h-11 rounded-xl bg-[#0a66c2] border-2 border-[var(--card-border)] flex items-center justify-center text-white shadow-[2px_3px_0_0_rgba(43,45,41,0.18)] hover:-translate-y-0.5 transition-transform"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Sai Mokshitha Monala"
              className="w-11 h-11 rounded-xl bg-[var(--accent-sage)] border-2 border-[var(--card-border)] flex items-center justify-center text-white shadow-[2px_3px_0_0_rgba(43,45,41,0.18)] hover:-translate-y-0.5 transition-transform"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right Column — ONLY instance of her actual photograph, stacked taped polaroid */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[360px] pt-4 pb-6 px-3">
            {/* Back stacked tilted sheets */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-6 bottom-8 rounded-lg border-2 border-[var(--card-border)] bg-[var(--card-bg)] -rotate-6 shadow-sm"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-5 bottom-7 rounded-lg border-2 border-[var(--accent-sage)]/60 bg-[var(--accent-mint)] rotate-3"
            />

            {/* Top masking tape strips */}
            <span
              aria-hidden="true"
              className="masking-tape -top-1 -left-1 -rotate-[28deg]"
            />
            <span
              aria-hidden="true"
              className="masking-tape -top-1 -right-1 rotate-[26deg]"
            />

            {/* Interactive Flip Polaroid Card */}
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-label={isFlipped ? 'Show portrait photograph' : 'Flip card for quick facts'}
              className="relative w-full block text-left rounded-lg border-2 border-[var(--card-border)] bg-[var(--card-bg)] p-3 pb-4 shadow-[6px_8px_0_0_rgba(74,120,112,0.22)] -rotate-1 hover:rotate-0 transition-transform duration-300"
            >
              {!isFlipped ? (
                <>
                  <div className="aspect-[4/5] w-full rounded overflow-hidden bg-stone-200 border border-[var(--card-border)]/20">
                    {!imgError ? (
                      <img
                        src={profileImg}
                        alt="Sai Mokshitha Monala"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-heading-theme text-3xl text-[var(--accent-sage)]">
                        SM
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-center font-heading-theme text-sm font-semibold text-[var(--accent-sage-dark)] tabular-nums">
                    B.Tech CSE · Amrita (2024–2028)
                  </p>
                </>
              ) : (
                <div className="aspect-[4/5] w-full rounded bg-[var(--accent-mint)]/45 border border-dashed border-[var(--accent-sage)] p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase text-[var(--accent-sage-dark)] mb-2">
                      Quick Notes
                    </p>
                    <h3 className="font-heading-theme text-xl font-bold text-[var(--ink-primary)] mb-3">
                      {personalInfo.name}
                    </h3>
                    <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                      <li>· Tech Lead @ Prachurya</li>
                      <li>· Infosys Springboard 7.0 Intern</li>
                      <li>· GSSoC ’26 Contributor</li>
                      <li>· Amrita CSE (2024–2028)</li>
                    </ul>
                  </div>
                  <p className="text-xs font-mono text-[var(--accent-sage-dark)]">
                    Resume available upon request
                  </p>
                </div>
              )}
            </button>

            {/* Flip button & playful handwritten note */}
            <div className="mt-3 flex items-center justify-between px-1">
              <span className="font-script text-xl font-semibold text-[var(--accent-sage-dark)] -rotate-2">
                ↙ ask me about RAG &amp; voice AI
              </span>
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1 font-script text-xl font-bold text-[var(--accent-sage-dark)] hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                flip <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Organic Pastel Blob Highlights connected by arrows */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease }}
        className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-center"
      >
        {blobStats.map((stat, idx) => (
          <div key={stat.value} className="flex items-center justify-center gap-3">
            <div
              className={`${stat.shape} w-full max-w-[230px] aspect-[1.22/1] flex flex-col items-center justify-center text-center px-5 py-6 transition-transform duration-300 hover:-translate-y-1`}
              style={{ backgroundColor: stat.bg }}
            >
              <p className="font-heading-theme text-2xl sm:text-[1.75rem] font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1.5 leading-snug">
                {stat.caption}
              </p>
            </div>
            {idx < blobStats.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden lg:inline-block font-script text-2xl font-bold text-[var(--ink-primary)] shrink-0 -mx-1"
              >
                →
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
};
