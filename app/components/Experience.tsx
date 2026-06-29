'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const experience = [
  { role: 'Senior Software Engineer (AI Focus)', company: 'LMNTO Performance IT', location: 'Dubai, UAE', period: 'May 2025 — Present', active: true, desc: 'Client-facing AI delivery engineer — bridging business stakeholders and production software using LLMs, RAG, AI agents, and full-stack development. Building RAG-based solutions with document ingestion, embeddings, vector search, and grounded LLM responses for accurate, context-aware outputs.' },
  { role: 'Senior Frontend Developer', company: 'LMNTO Performance IT', location: 'Dubai, UAE', period: 'June 2022 — May 2025', active: false, desc: 'Led frontend development of a multi-module digital asset infrastructure platform — nodes, machines, liquidity pools, wallets, and on-chain programs. Architected a scalable React + TypeScript SPA with 20+ views and wallet integration using ethers.js and web3.js. Established CI/CD pipelines with Bitbucket Pipelines + Docker.' },
  { role: 'Front End Developer', company: 'Code Experts', location: 'Riyadh, Saudi Arabia', period: 'October 2020 — May 2022', active: false, desc: 'Delivered and iterated mobile and web products across client engagements. Built applications using React Native, Swift, Kotlin, and Flutter. Led mobile architecture decisions balancing feature velocity with long-term maintainability.' },
  { role: 'Frontend Developer', company: 'Intellectus', location: 'Damascus, Syria', period: 'January 2019 — August 2020', active: false, desc: 'Integrated designs and wireframes into application code. Collaborated with UX researchers to translate research into polished, accessible mobile interfaces. Owned end-to-end API integration, error handling, and debugging.' },
];

function ExperienceItem({ exp, index }: { exp: typeof experience[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 80 }} style={{ position: 'relative' }}>
      {/* Dot */}
      <div style={{ position: 'absolute', left: -38, top: 4, width: 18, height: 18, borderRadius: '50%', background: exp.active ? '#8b5cf6' : '#14141f', border: `2px solid ${exp.active ? '#8b5cf6' : 'rgba(255,255,255,0.15)'}`, boxShadow: exp.active ? '0 0 12px rgba(139,92,246,0.6)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {exp.active && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 4 }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 18, color: '#f0f0f5' }}>{exp.role}</h3>
        {exp.active && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80', fontFamily: 'var(--font-jakarta)' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
            Active
          </span>
        )}
      </div>
      <div style={{ fontFamily: 'var(--font-mono-code)', fontSize: 13, color: '#6f6f86', marginBottom: 10 }}>
        {exp.company} · {exp.location} · {exp.period}
      </div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: '#aeaebf', fontFamily: 'var(--font-jakarta)', maxWidth: 680 }}>{exp.desc}</p>
    </motion.div>
  );
}

export default function Experience() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  return (
    <section id="experience" className="scroll-mt-20" style={{ position: 'relative', zIndex: 10, maxWidth: 1180, margin: '0 auto', padding: '30px 24px 50px' }}>
      <motion.div ref={headerRef} initial={{ opacity: 0, y: 24 }} animate={isHeaderInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, type: 'spring' }} style={{ marginBottom: 40 }}>
        <div style={{ fontFamily: 'var(--font-mono-code)', fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: 12 }}>02 — The Road So Far</div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-sora)', fontWeight: 800, fontSize: 'clamp(32px, 5.5vw, 56px)', letterSpacing: '-0.025em', color: '#f0f0f5' }}>Experience.</h2>
      </motion.div>
      <div style={{ position: 'relative', paddingLeft: 48 }}>
        <div style={{ position: 'absolute', left: 18, top: 6, bottom: 28, width: 2, background: 'linear-gradient(to bottom, #8b5cf6 0%, #06b6d4 50%, rgba(255,255,255,0.06) 100%)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {experience.map((exp, i) => <ExperienceItem key={i} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  );
}
