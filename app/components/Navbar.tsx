'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const curr = window.scrollY;
      setScrolled(curr > 20);
      setHidden(curr > lastScrollY && curr > 100);
      setLastScrollY(curr);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const sections = ['home', 'projects', 'experience', 'skills', 'contact'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <>
      {/*
        FIX: Framer Motion's `animate={{ y }}` applies CSS `transform: translateY()`
        which clobbers any `transform: translateX(-50%)` on the same element.
        Solution: use a static wrapper for centering, animate only the inner div.
      */}
      <div
        style={{
          position: 'fixed',
          top: 18,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 16px',
          pointerEvents: 'none', // clicks pass through the empty sides
        }}
      >
        <motion.div
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: hidden ? -120 : 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: 'min(1120px, 100%)', pointerEvents: 'auto' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              padding: '11px 14px 11px 22px',
              borderRadius: 18,
              background: scrolled
                ? 'rgba(20,20,31,0.72)'
                : 'rgba(20,20,31,0.4)',
              backdropFilter: 'blur(18px) saturate(150%)',
              WebkitBackdropFilter: 'blur(18px) saturate(150%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
              transition: 'background 0.3s',
            }}
          >
            {/* Logo */}
            <a
              href="#home"
              style={{
                fontFamily: 'var(--font-sora)',
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: '-0.02em',
                textDecoration: 'none',
                background: 'linear-gradient(120deg, #8b5cf6, #06b6d4)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                flexShrink: 0,
              }}
            >
              AH.
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 10,
                    fontFamily: 'var(--font-jakarta)',
                    fontWeight: 500,
                    fontSize: 14,
                    textDecoration: 'none',
                    color:
                      activeSection === link.href.slice(1)
                        ? '#f0f0f5'
                        : '#8888a2',
                    background:
                      activeSection === link.href.slice(1)
                        ? 'rgba(139,92,246,0.12)'
                        : 'transparent',
                    border: `1px solid ${activeSection === link.href.slice(1) ? 'rgba(139,92,246,0.28)' : 'transparent'}`,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== link.href.slice(1))
                      e.currentTarget.style.color = '#f0f0f5';
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== link.href.slice(1))
                      e.currentTarget.style.color = '#8888a2';
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Hire Me */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="hidden md:inline-flex items-center gap-2 flex-shrink-0"
              style={{
                padding: '9px 18px',
                borderRadius: 12,
                fontFamily: 'var(--font-jakarta)',
                fontWeight: 600,
                fontSize: 14,
                color: '#0d0d14',
                textDecoration: 'none',
                background: 'linear-gradient(120deg, #8b5cf6, #06b6d4)',
                boxShadow: '0 6px 20px rgba(139,92,246,0.4)',
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#0d0d14',
                  display: 'inline-block',
                }}
              />
              Hire Me
            </motion.a>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-2"
              style={{
                color: '#9090a8',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: 78,
              left: 16,
              right: 16,
              zIndex: 49,
              borderRadius: 16,
              background: 'rgba(20,20,31,0.95)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '12px 8px',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  borderRadius: 10,
                  fontFamily: 'var(--font-jakarta)',
                  fontWeight: 500,
                  fontSize: 15,
                  textDecoration: 'none',
                  color:
                    activeSection === link.href.slice(1)
                      ? '#f0f0f5'
                      : '#8888a2',
                  background:
                    activeSection === link.href.slice(1)
                      ? 'rgba(139,92,246,0.1)'
                      : 'transparent',
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
