'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const EMAIL = 'a.hassouneh32@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setToastVisible(true);
      setTimeout(() => {
        setCopied(false);
        setToastVisible(false);
      }, 2500);
    });
  };

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 900,
          margin: '0 auto',
          padding: '40px 24px 36px',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: 'spring' }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono-code)',
              fontSize: 13,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#8b5cf6',
              marginBottom: 14,
            }}
          >
            04 — Say Hello
          </div>
          <h2
            style={{
              margin: '0 0 18px',
              fontFamily: 'var(--font-sora)',
              fontWeight: 800,
              fontSize: 'clamp(40px, 8vw, 80px)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              color: '#f0f0f5',
            }}
          >
            Let&apos;s build{' '}
            <span
              style={{
                background:
                  'linear-gradient(120deg, #8b5cf6, #06b6d4, #f59e0b)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                animation: 'shimmer 8s linear infinite',
              }}
            >
              something
            </span>
            .
          </h2>
          <p
            style={{
              maxWidth: 540,
              margin: '0 auto 28px',
              fontSize: 17,
              lineHeight: 1.65,
              color: '#aeaebf',
              fontFamily: 'var(--font-jakarta)',
            }}
          >
            I&apos;m open to senior engineering roles, AI delivery work, and
            ambitious Web3 builds. Got something in mind? Drop a line — I reply
            fast.
          </p>

          {/* Email copy */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: 18,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px 12px 20px',
                borderRadius: 14,
                background: '#14141f',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono-code)',
                  fontSize: 14,
                  color: '#e6e6ef',
                }}
              >
                {EMAIL}
              </span>
              <motion.button
                onClick={copyEmail}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.93 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 14px',
                  borderRadius: 10,
                  border: 'none',
                  background: copied
                    ? 'rgba(34,197,94,0.15)'
                    : 'rgba(139,92,246,0.15)',
                  color: copied ? '#4ade80' : '#a78bfa',
                  fontFamily: 'var(--font-jakarta)',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {copied ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
                {copied ? 'Copied!' : 'Copy'}
              </motion.button>
            </div>
          </div>

          {/* Social links */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'center',
            }}
          >
            {[
              {
                label: 'LinkedIn',
                icon: 'in',
                href: 'https://linkedin.com/in/ahmad-hassouneh',
                color: '#06b6d4',
              },
              {
                label: 'GitHub',
                icon: '{ }',
                href: 'https://github.com/ahass32',
                color: '#8b5cf6',
              },
              {
                label: 'Email',
                icon: '@',
                href: `mailto:${EMAIL}`,
                color: '#f59e0b',
              },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ translateY: -3, scale: 1.04 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 20px',
                  borderRadius: 12,
                  background: '#14141f',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontFamily: 'var(--font-jakarta)',
                  fontWeight: 600,
                  fontSize: 14,
                  color: '#e6e6ef',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = `${link.color}50`)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')
                }
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono-code)',
                    fontSize: 13,
                    color: link.color,
                  }}
                >
                  {link.icon}
                </span>
                {link.label} ↗
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <footer
          style={{
            marginTop: 60,
            paddingTop: 22,
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            fontFamily: 'var(--font-mono-code)',
            fontSize: 12,
            color: '#70708a',
          }}
        >
          <span>© 2026 Ahmad Hassouneh — Dubai, UAE</span>
          <a
            href="#home"
            style={{
              color: '#9a9ab0',
              textDecoration: 'none',
              transition: 'color 0.25s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#f59e0b')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#9a9ab0')}
          >
            Back to top ↑
          </a>
        </footer>
      </section>

      {/* Toast */}
      <motion.div
        animate={{ y: toastVisible ? 0 : 20, opacity: toastVisible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{
          position: 'fixed',
          left: '50%',
          bottom: 32,
          zIndex: 9998,
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 20px',
            borderRadius: 14,
            background: 'rgba(20,20,31,0.9)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(34,197,94,0.4)',
            boxShadow: '0 14px 44px rgba(0,0,0,0.45)',
            fontSize: 14,
            color: '#f0f0f5',
            fontFamily: 'var(--font-jakarta)',
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0d0d14',
              fontSize: 11,
              fontWeight: 800,
            }}
          >
            ✓
          </span>
          Email copied to clipboard
        </div>
      </motion.div>
    </>
  );
}
