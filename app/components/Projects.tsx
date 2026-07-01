'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion';

const projects = [
  {
    tag: '// nodelink — node infra',
    title: 'Nodelink',
    desc: 'Decentralized node infrastructure with a real-time orchestration dashboard for Web3 operators. 200k+ users worldwide.',
    tech: ['Next.js', 'Web3', 'Node.js', 'WebSockets'],
    link: 'https://nodelink.now/',
    glow: 'rgba(6,182,212,0.35)',
    accent: '#06b6d4',
  },
  {
    tag: '// homnifi — defi wallet',
    title: 'Homnifi',
    desc: 'Unified Web3 wallet & dashboard — DeFi staking, rewards, and on-chain portfolio in one place.',
    tech: ['React', 'Ethers.js', 'RAG', 'Tailwind'],
    link: 'https://homnifi.com/',
    glow: 'rgba(139,92,246,0.35)',
    accent: '#8b5cf6',
  },
  {
    tag: '// koinbay — crypto exchange',
    title: 'KoinBay',
    desc: 'Licensed centralized cryptocurrency exchange — real-time trading, multi-language support, and secure transaction flows.',
    tech: ['React', 'web3.js', 'WebSockets', 'CI/CD'],
    link: 'https://www.koinbay.com/en-US',
    glow: 'rgba(245,158,11,0.35)',
    accent: '#f59e0b',
  },
  {
    tag: '// 2access — digital infra',
    title: '2Access',
    desc: 'Secure digital access platform focused on authentication, connectivity, and decentralized access management solutions.',
    tech: ['React', 'TypeScript', 'Auth', 'Web3'],
    link: 'https://mainpt.2access.io/auth/login',
    glow: 'rgba(16,185,129,0.35)',
    accent: '#10b981',
  },
  {
    tag: '// layerk — l3 ecosystem',
    title: 'LayerK',
    desc: 'Layer-K blockchain ecosystem dApp — validator dashboard, tokenomics, and staking flows on Arbitrum.',
    tech: ['React', 'TypeScript', 'Web3', 'DeFi'],
    link: 'https://layerk.com/',
    glow: 'rgba(244,114,182,0.35)',
    accent: '#f472b6',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);
  const sx = useSpring(rotateX, { damping: 25, stiffness: 300 });
  const sy = useSpring(rotateY, { damping: 25, stiffness: 300 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        type: 'spring',
        stiffness: 80,
      }}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ y: -4 }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          borderRadius: 20,
          overflow: 'hidden',
          background: '#14141f',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Card header strip */}
        <div
          style={{
            position: 'relative',
            height: 130,
            display: 'flex',
            alignItems: 'flex-end',
            padding: 16,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(135deg, ${project.glow}, transparent 70%)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.015) 10px, rgba(255,255,255,0.015) 11px)',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--font-mono-code)',
              fontSize: 12.5,
              color: project.accent,
            }}
          >
            {project.tag}
          </span>
        </div>
        {/* Body */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            padding: 20,
            flex: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-sora)',
                fontWeight: 700,
                fontSize: 20,
                color: '#f0f0f5',
              }}
            >
              {project.title}
            </h3>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flexShrink: 0,
                fontSize: 13,
                fontWeight: 500,
                color: '#6f6f86',
                textDecoration: 'none',
                fontFamily: 'var(--font-jakarta)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = project.accent)
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = '#6f6f86')}
            >
              Live ↗
            </a>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 14.5,
              lineHeight: 1.6,
              color: '#aeaebf',
              fontFamily: 'var(--font-jakarta)',
            }}
          >
            {project.desc}
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginTop: 'auto',
              paddingTop: 8,
            }}
          >
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 500,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#b0b0c4',
                  fontFamily: 'var(--font-mono-code)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  return (
    <section
      id="projects"
      className="scroll-mt-20"
      style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1180,
        margin: '0 auto',
        padding: '30px 24px 50px',
      }}
    >
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 24 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, type: 'spring' }}
        style={{ marginBottom: 42 }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono-code)',
            fontSize: 13,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#8b5cf6',
            marginBottom: 12,
          }}
        >
          01 — Selected Work
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: 'var(--font-sora)',
            fontWeight: 800,
            fontSize: 'clamp(32px, 5.5vw, 56px)',
            letterSpacing: '-0.025em',
            color: '#f0f0f5',
          }}
        >
          Things I&apos;ve shipped.
        </h2>
      </motion.div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
          gap: 22,
        }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
