'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-[#0a0a0f] border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent font-bold">
            AH.
          </span>
          <span className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Ahmad Hassouneh
          </span>
        </div>

        <div className="flex items-center gap-6">
          {[
            { label: 'GitHub', href: 'https://github.com/ahass32' },
            {
              label: 'LinkedIn',
              href: 'https://linkedin.com/in/ahmad-hassouneh',
            },
            { label: 'Email', href: 'mailto:a.hassouneh32@gmail.com' },
          ].map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={
                link.href.startsWith('http') ? 'noopener noreferrer' : undefined
              }
              whileHover={{ y: -2 }}
              className="text-slate-600 hover:text-slate-300 transition-colors text-sm"
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
