import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Resume</h2>
        <p className="mt-3 text-slate-300/80">Download or view the resume. Expected file: `public/resume.pdf`.</p>

        <PremiumCard className="mt-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Professional Snapshot</div>
              <div className="mt-2 font-semibold text-slate-100">AI • Full Stack • Leadership</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-emerald-400/25 transition text-center"
              >
                View Resume
              </a>
              <a
                href="/resume.pdf"
                download
                className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/15 transition text-center"
              >
                Download Resume
              </a>
            </div>
          </div>
        </PremiumCard>
      </SectionReveal>
    </section>
  );
}

