import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { SectionRibbon } from '../components/SectionRibbon';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `Portfolio Contact from ${formData.name.trim()}`
    )}&body=${encodeURIComponent(
      `${formData.message.trim()}\n\nSender Email: ${formData.email.trim()}`
    )}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="lg:pl-8">
        <SectionRibbon
          number="8"
          title="Contact"
          note="say hello anytime"
          tint="peach"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="ink-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase text-[var(--ink-muted)] flex items-center gap-1.5">
                  <Mail size={14} className="text-[var(--accent-sage-dark)]" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[var(--card-border)]/40 text-xs font-semibold text-[var(--accent-sage-dark)] hover:bg-[var(--accent-mint)]/50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={12} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-base font-bold text-[var(--ink-primary)] hand-underline break-all"
              >
                {personalInfo.email}
              </a>
              <p className="text-xs text-[var(--ink-muted)] mt-3">
                Resume available upon request.
              </p>
            </div>

            <div className="ink-card rounded-2xl p-6 space-y-3">
              <p className="font-mono text-xs uppercase text-[var(--ink-muted)]">Profiles</p>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--card-border)]/35 hover:bg-[var(--accent-mint)]/45 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Github size={18} className="text-[var(--ink-primary)]" />
                  <span>
                    <span className="block text-sm font-bold text-[var(--ink-primary)]">
                      GitHub
                    </span>
                    <span className="block text-xs font-mono text-[var(--ink-muted)]">
                      @mokshithamonala
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={15} className="text-[var(--accent-sage-dark)]" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--card-border)]/35 hover:bg-[var(--accent-lavender)]/55 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Linkedin size={18} className="text-[#0a66c2]" />
                  <span>
                    <span className="block text-sm font-bold text-[var(--ink-primary)]">
                      LinkedIn
                    </span>
                    <span className="block text-xs font-mono text-[var(--ink-muted)]">
                      in/mokshitha-monala
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={15} className="text-[var(--accent-sage-dark)]" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 ink-card-lavender rounded-2xl p-6 sm:p-8 relative"
          >
            <span aria-hidden="true" className="masking-tape -top-2.5 right-10 -rotate-3" />

            <h3 className="font-heading-theme text-xl font-bold text-[var(--ink-primary)] mb-1">
              Write a note
            </h3>
            <p className="text-xs text-[var(--ink-muted)] mb-5">
              Opens your email client pre-addressed to {personalInfo.email}.
            </p>

            {formSubmitted ? (
              <div className="p-5 rounded-xl bg-[var(--accent-mint)]/55 border border-[var(--accent-sage)] space-y-3">
                <p className="font-heading-theme font-bold text-[var(--ink-primary)]">
                  Draft ready in your email app!
                </p>
                <p className="text-sm text-[var(--ink-secondary)]">
                  If it did not open automatically, email me at{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="hand-underline font-semibold text-[var(--ink-primary)]"
                  >
                    {personalInfo.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="px-4 py-2 rounded-full bg-[var(--accent-sage)] text-white text-xs font-semibold border border-[var(--card-border)]"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border-[1.5px] border-[var(--card-border)]/50 focus:border-[var(--accent-sage)] text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border-[1.5px] border-[var(--card-border)]/50 focus:border-[var(--accent-sage)] text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Mokshitha, I'd love to chat about..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border-[1.5px] border-[var(--card-border)]/50 focus:border-[var(--accent-sage)] text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-sage)] hover:bg-[var(--accent-sage-dark)] text-white text-sm font-semibold border-2 border-[var(--card-border)] shadow-[3px_3px_0_0_rgba(43,45,41,0.2)] transition-all"
                >
                  <Send size={14} />
                  Submit Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
