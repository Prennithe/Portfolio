import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="font-serif text-3xl text-slate-100">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300/80">{label}</div>
    </div>
  );
}

export default function Hero() {
  const nav = useNavigate();

  return (
    <header className="relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 -right-24 h-80 w-80 rounded-full bg-emerald-500/8 blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.12),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.08),transparent_45%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:pt-16">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200/95">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Future AI Engineer • Technology Leader • Modern Product Builder
              </div>

              <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
                PRENNITHE S G
              </h1>
              <p className="mt-4 text-slate-200/85 text-base sm:text-lg">
                <span className="text-emerald-300">AI Enthusiast</span> • Full Stack Developer • Problem Solver
              </p>

              <p className="mt-6 max-w-xl text-slate-300/80 text-sm sm:text-base leading-relaxed">
                Building intelligent software solutions through artificial intelligence, full-stack development,
                data analytics, and innovation-driven engineering.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <motion.a
                  whileHover={{ scale: 1.01 }}
                  href="#projects"
                  className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/15 transition"
                >
                  Explore My Work
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.01 }}
                  href="/resume.pdf"
                  className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-emerald-400/25 transition"
                >
                  Download Resume
                </motion.a>
              </div>

              <div className="mt-8 flex items-center gap-4 text-xs text-slate-300/80">
                <div className="h-px w-10 bg-gradient-to-r from-emerald-400/0 via-emerald-400/50 to-transparent" />
                <span className="tracking-wide">Precision engineering for real-world impact</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PremiumCard className="p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-300/80">Highlights</div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Stat value="8.94" label="CGPA" />
                  <Stat value="1000+" label="Problems Solved" />
                  <Stat value="4+" label="Major Projects" />
                  <Stat value="VP" label="Centre for Innovation" />
                </div>
                <div className="mt-5 text-sm text-slate-300/80">
                  Recruiter-ready profile focused on leadership, delivery, and measurable technical outcomes.
                </div>
              </PremiumCard>
            </div>
          </div>
        </SectionReveal>
      </div>
    </header>
  );
}

