import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Stack', href: '#skills' },
  { label: 'Awards', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 240;
      let current = 'home';

      const sectionIds = [
        'home',
        'about',
        'experience',
        'projects',
        'ecosystem',
        'journey',
        'skills',
        'achievements',
        'education',
        'contact',
      ];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          const id = sectionIds[i];
          if (id === 'about') current = 'home';
          else if (id === 'journey') current = 'ecosystem';
          else if (id === 'education') current = 'achievements';
          else current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      {/* Desktop Floating Pill Bar — Notebook Mode Only (no mode switcher) */}
      <div className="hidden lg:flex justify-center">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full px-2 py-1.5 shadow-[0_10px_28px_rgba(37,39,36,0.16)] border border-[rgba(43,45,41,0.18)]"
          style={{ backgroundColor: 'var(--nav-bg)' }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className="relative px-3.5 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200"
                style={{
                  color: isActive ? 'var(--nav-active-ink)' : 'var(--nav-ink)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ backgroundColor: 'var(--nav-active-bg)' }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenResume}
            className="px-3.5 py-1.5 text-lg leading-none font-bold whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
            style={{
              fontFamily: 'var(--font-script)',
              color: 'var(--nav-ink)',
            }}
          >
            Resume
          </button>
        </nav>
      </div>

      {/* Mobile Compact Floating Bar */}
      <div className="lg:hidden flex items-center justify-between gap-2 max-w-md mx-auto">
        <a
          href="#home"
          className="pointer-events-auto px-4 py-2 rounded-full border-2 border-[var(--card-border)] bg-[var(--nav-bg)] text-sm font-bold whitespace-nowrap shadow-sm text-[#f7faf8]"
        >
          Mokshitha.
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="pointer-events-auto w-10 h-10 rounded-full border-2 border-[var(--card-border)] bg-[var(--nav-bg)] flex items-center justify-center text-[#f7faf8]"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden pointer-events-auto mt-2 mx-auto max-w-md rounded-2xl ink-card p-4 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--accent-mint)] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 px-4 py-2.5 rounded-xl bg-[var(--accent-sage)] text-white text-sm font-semibold"
            >
              Resume Request
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
