'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import Image from 'next/image';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [avatarError, setAvatarError] = useState(false);
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const ringControls = useAnimation();

  useEffect(() => {
    ringControls.start({
      rotate: 360,
      transition: {
        duration: isAvatarHovered ? 1.2 : 7,
        repeat: Infinity,
        ease: 'linear',
      },
    });
  }, [isAvatarHovered, ringControls]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0,
      h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const cols = ['139,92,246', '6,182,212', '245,158,11'];
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * (w || window.innerWidth),
      y: Math.random() * (h || window.innerHeight),
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      a: Math.random() * 0.4 + 0.1,
      col: cols[Math.floor(Math.random() * cols.length)],
      tw: Math.random() * Math.PI * 2,
    }));
    let raf: number;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.tw += 0.012;
        p.x += p.vx + Math.sin(p.tw) * 0.07;
        p.y += p.vy + Math.cos(p.tw) * 0.07;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.col},${p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const firstName = ['A', 'h', 'm', 'a', 'd'];
  const lastName = ['H', 'a', 's', 's', 'o', 'u', 'n', 'e', 'h'];

  // Letter animation: slow fall on enter, fast spring-back on leave
  const letterHover = {
    rotateX: -38,
    scale: 1.12,
    transition: { type: 'spring' as const, stiffness: 50, damping: 8 }, // enter: slow
  };
  const letterExit = {
    // This transition applies when leaving whileHover (back to 0)
    type: 'spring' as const,
    stiffness: 380,
    damping: 28,
  };

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        height: '100svh',
        minHeight: 600,
        padding: '88px 24px 24px',
        background:
          'radial-gradient(120% 90% at 70% -10%, #16121f 0%, #0d0d14 55%)',
      }}
    >
      {/* Blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div
          className="absolute rounded-full"
          style={{
            top: '-12%',
            left: '-8%',
            width: '46vw',
            height: '46vw',
            background:
              'radial-gradient(circle, rgba(139,92,246,0.42), transparent 65%)',
            filter: 'blur(70px)',
            animation: 'blob1 18s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: '18%',
            right: '-12%',
            width: '42vw',
            height: '42vw',
            background:
              'radial-gradient(circle, rgba(6,182,212,0.34), transparent 65%)',
            filter: 'blur(80px)',
            animation: 'blob2 22s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: '-18%',
            left: '28%',
            width: '40vw',
            height: '40vw',
            background:
              'radial-gradient(circle, rgba(245,158,11,0.22), transparent 65%)',
            filter: 'blur(90px)',
            animation: 'blob3 26s ease-in-out infinite',
          }}
        />
      </div>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            'radial-gradient(120% 80% at 50% 40%, transparent 55%, rgba(0,0,0,0.35) 100%)',
        }}
      />

      {/* All hero content in one flow column — no absolute scroll icon */}
      <div
        className="relative flex flex-col items-center"
        style={{ zIndex: 10, gap: 16, maxWidth: 820, width: '100%' }}
      >
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.05,
            type: 'spring',
            stiffness: 80,
          }}
          style={{
            position: 'relative',
            width: 120,
            height: 120,
            flexShrink: 0,
          }}
          onHoverStart={() => setIsAvatarHovered(true)}
          onHoverEnd={() => setIsAvatarHovered(false)}
        >
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: -12,
              background:
                'radial-gradient(circle, rgba(139,92,246,0.5), transparent 70%)',
              filter: 'blur(12px)',
            }}
            animate={{ opacity: isAvatarHovered ? 0.9 : 0.45 }}
            transition={{ duration: 0.5 }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: 0,
              background:
                'conic-gradient(from 0deg, #8b5cf6, #06b6d4, #f59e0b, #8b5cf6)',
            }}
            animate={ringControls}
          />
          <div
            className="absolute rounded-full"
            style={{ inset: 4, background: '#14141f' }}
          />
          <div
            className="absolute rounded-full overflow-hidden"
            style={{ inset: 4 }}
          >
            {avatarError ? (
              <div
                className="w-full h-full flex items-center justify-center text-white text-xl font-bold"
                style={{
                  background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
                  fontFamily: 'var(--font-sora)',
                }}
              >
                AH
              </div>
            ) : (
              <Image
                src="/avatar.png"
                alt="Ahmad Hassouneh"
                fill
                className="object-cover"
                priority
                onError={() => setAvatarError(true)}
              />
            )}
          </div>
          <div
            className="absolute flex items-center justify-center rounded-full"
            style={{
              right: 2,
              bottom: 6,
              width: 22,
              height: 22,
              background: '#14141f',
              border: '2px solid #0d0d14',
              zIndex: 10,
            }}
          >
            <div
              className="rounded-full bg-emerald-400"
              style={{ width: 10, height: 10 }}
            />
          </div>
        </motion.div>

        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, type: 'spring' }}
          className="inline-flex items-center gap-2"
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: 'var(--font-mono-code)',
            fontSize: 12,
            color: '#b9b9c8',
            letterSpacing: '0.02em',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#f59e0b',
              boxShadow: '0 0 8px #f59e0b',
              display: 'inline-block',
            }}
          />
          Based in Dubai, UAE — open to building
        </motion.div>

        {/* Name — letters fall slowly on hover, spring back fast on leave */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.18,
            type: 'spring',
            stiffness: 80,
          }}
          aria-label="Ahmad Hassouneh"
          style={{
            margin: 0,
            fontFamily: 'var(--font-sora)',
            fontWeight: 800,
            fontSize: 'clamp(32px, 7.5vw, 96px)',
            lineHeight: 0.92,
            letterSpacing: '-0.035em',
            whiteSpace: 'nowrap',
            perspective: 900,
          }}
        >
          {firstName.map((l, i) => (
            <motion.span
              key={i}
              className="shimmer-text"
              style={{ display: 'inline-block', transformOrigin: '50% 100%' }}
              whileHover={letterHover}
              transition={letterExit}
            >
              {l}
            </motion.span>
          ))}
          <span style={{ display: 'inline-block', width: '0.25em' }} />
          {lastName.map((l, i) => (
            <motion.span
              key={i}
              className="shimmer-text"
              style={{ display: 'inline-block', transformOrigin: '50% 100%' }}
              whileHover={letterHover}
              transition={letterExit}
            >
              {l}
            </motion.span>
          ))}
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26, type: 'spring' }}
          className="flex items-center gap-1"
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 600,
            fontSize: 'clamp(16px, 3vw, 28px)',
            color: '#e6e6ef',
            minHeight: '1.4em',
          }}
        >
          <span style={{ color: '#7e7e92', fontWeight: 500 }}>
            I&apos;m a&nbsp;
          </span>
          <TypeAnimation
            sequence={[
              'AI Delivery Engineer',
              2400,
              'Web3 Builder',
              2200,
              'Frontend Architect',
              2200,
              'RAG Pipeline Engineer',
              2200,
            ]}
            wrapper="span"
            speed={55}
            repeat={Infinity}
            style={{
              background: 'linear-gradient(120deg, #8b5cf6, #06b6d4)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          />
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, type: 'spring' }}
          style={{
            maxWidth: 580,
            margin: 0,
            fontSize: 'clamp(13px, 1.6vw, 16px)',
            lineHeight: 1.65,
            color: '#aeaebf',
            fontFamily: 'var(--font-jakarta)',
          }}
        >
          Senior Software Engineer shipping{' '}
          <span style={{ color: '#e6e6ef', fontWeight: 600 }}>
            AI delivery systems
          </span>
          , on-chain products, and delightfully fast frontends. I turn fuzzy
          ideas into things people actually want to click — RAG pipelines, LLM
          agents, and pixel-tight React, end to end.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, type: 'spring' }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scaleY: 0.88, scaleX: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="inline-flex items-center gap-2 no-underline"
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              fontFamily: 'var(--font-jakarta)',
              fontWeight: 600,
              fontSize: 15,
              color: '#0d0d14',
              background: 'linear-gradient(120deg, #8b5cf6, #7c3aed)',
              boxShadow: '0 10px 30px rgba(139,92,246,0.45)',
            }}
          >
            View My Work
          </motion.a>
          <motion.a
            href="/Ahmad_Hassouneh_Senior_Software_Developer (1).pdf"
            download
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scaleY: 0.88, scaleX: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="inline-flex items-center gap-2 no-underline"
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              fontFamily: 'var(--font-jakarta)',
              fontWeight: 600,
              fontSize: 15,
              color: '#e6e6ef',
              background: 'rgba(255,255,255,0.02)',
              border: '1.5px solid rgba(139,92,246,0.5)',
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scaleY: 0.88, scaleX: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="inline-flex items-center gap-2 no-underline"
            style={{
              padding: '12px 20px',
              borderRadius: 14,
              fontFamily: 'var(--font-jakarta)',
              fontWeight: 600,
              fontSize: 15,
              color: '#aeaebf',
              background: 'transparent',
            }}
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Scroll indicator — in flow, directly below the CTAs */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-2 no-underline"
          style={{ color: '#6f6f86', marginTop: 4 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono-code)',
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center"
            style={{
              width: 22,
              height: 34,
              borderRadius: 12,
              border: '1.5px solid rgba(255,255,255,0.18)',
              paddingTop: 6,
            }}
          >
            <div
              style={{
                width: 3,
                height: 3,
                borderRadius: '50%',
                background: 'currentColor',
              }}
            />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
