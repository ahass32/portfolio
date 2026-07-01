'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skillGroups = [
  {
    icon: '🧠',
    name: 'AI / LLM',
    accent: '#8b5cf6',
    items: [
      'RAG Pipelines',
      'LLM Agents',
      'LangChain',
      'OpenAI / Claude',
      'Vector DBs',
      'Prompt Eng.',
    ],
  },
  {
    icon: '⛓',
    name: 'Blockchain',
    accent: '#06b6d4',
    items: [
      'Web3.js',
      'Ethers.js',
      'Solidity',
      'Smart Contracts',
      'Wagmi',
      'DeFi',
    ],
  },
  {
    icon: '⚛️',
    name: 'Frontend',
    accent: '#f472b6',
    items: [
      'React',
      'Next.js 15',
      'TypeScript',
      'Tailwind v4',
      'Framer Motion',
      'Zustand',
    ],
  },
  {
    icon: '📱',
    name: 'Mobile',
    accent: '#10b981',
    items: ['React Native', 'Expo', 'Swift', 'Kotlin', 'Flutter'],
  },
  {
    icon: '🛠️',
    name: 'Backend & DevOps',
    accent: '#f59e0b',
    items: [
      'Node.js',
      'NestJS',
      'AWS',
      'Docker',
      'CI/CD',
      'Bitbucket Pipelines',
    ],
  },
];

function SkillGroup({
  group,
  index,
}: {
  group: (typeof skillGroups)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        type: 'spring',
        stiffness: 80,
      }}
      style={{
        padding: 24,
        borderRadius: 18,
        background: '#14141f',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 16,
        }}
      >
        <span style={{ fontSize: 22 }}>{group.icon}</span>
        <span
          style={{
            fontFamily: 'var(--font-sora)',
            fontWeight: 700,
            fontSize: 17,
            color: group.accent,
          }}
        >
          {group.name}
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {group.items.map((item, i) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              delay: index * 0.07 + i * 0.04,
              type: 'spring',
              stiffness: 200,
              damping: 15,
            }}
            whileHover={{ scale: 1.08, color: group.accent }}
            style={{
              padding: '5px 14px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 500,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#b0b0c4',
              fontFamily: 'var(--font-jakarta)',
              display: 'inline-block',
              transition: 'color 0.2s',
            }}
          >
            {item}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  return (
    <section
      id="skills"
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
        style={{ marginBottom: 40 }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono-code)',
            fontSize: 13,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#f59e0b',
            marginBottom: 12,
          }}
        >
          03 — Toolbox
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
          Skills &amp; tools.
        </h2>
      </motion.div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: 20,
        }}
      >
        {skillGroups.map((g, i) => (
          <SkillGroup key={g.name} group={g} index={i} />
        ))}
      </div>
    </section>
  );
}
