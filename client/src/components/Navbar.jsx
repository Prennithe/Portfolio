import React from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'About', to: '#about' },
  { label: 'Journey', to: '#journey' },
  { label: 'Experience', to: '#experience' },
  { label: 'Projects', to: '#projects' },
  { label: 'Skills', to: '#skills' },
  { label: 'Coding', to: '#coding' },
  { label: 'Certifications', to: '#certifications' },
  { label: 'Achievements', to: '#achievements' },
  { label: 'Resume', to: '#resume' },
  { label: 'Contact', to: '#contact' }
];

function NavLink({ label, to }) {
  return (
    <a
      href={to}
      className="relative text-sm tracking-wide text-slate-200/90 hover:text-emerald-400 transition-colors"
    >
      <span className="inline-block px-2 py-1">{label}</span>
      <span className="pointer-events-none absolute left-2 right-2 bottom-0 h-px bg-emerald-400/60 opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
}

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-3 rounded-2xl border border-white/10 bg-black/55 backdrop-blur-xl shadow-soft">
          <div className="grid grid-cols-[auto_1fr_auto] items-center px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 to-white/5 flex items-center justify-center">
                <span className="text-emerald-300 font-bold">PS</span>
              </div>
              <div className="hidden sm:block min-w-[240px]">
                <div className="flex flex-col justify-center leading-none">
                  <p className="font-serif text-sm md:text-[0.92rem] text-slate-100 whitespace-nowrap">PRENNITHE S G</p>
                  <p className="mt-1 text-xs text-slate-300/70 whitespace-nowrap">Future AI Engineer</p>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center min-w-0">
              <div className="flex items-center gap-2 whitespace-nowrap">
                {navItems.map((item) => (
                  <div key={item.to} className="group shrink-0">
                    <NavLink label={item.label} to={item.to} />
                  </div>
                ))}
              </div>
            </div>

            <div className="h-0" />
          </div>
        </div>
      </div>

      <div className="md:hidden px-4">
        <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
          {navItems.map((item) => (
            <a
              key={item.to}
              href={item.to}
              className="shrink-0 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs text-slate-200 hover:border-emerald-400/30 hover:text-emerald-200 transition"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

