import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';

const items = [
  {
    range: '2024 – Present',
    title: 'Sri Eshwar College of Engineering',
    detail: 'B.Tech Computer Science and Business Systems',
    meta: 'CGPA: 8.94'
  },
  {
    range: '2023 – 2024',
    title: 'Higher Secondary Education',
    detail: '',
    meta: 'Score: 83.5%'
  },
  {
    range: '2021 – 2022',
    title: 'Higher Secondary First Year',
    detail: '',
    meta: 'Score: 84.6%'
  },
  {
    range: '2020 – 2021',
    title: 'SSLC',
    detail: '',
    meta: 'Score: 83.5%'
  }
];

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Journey</h2>
        <p className="mt-3 text-slate-300/80">An academic path shaped by consistency and measurable growth.</p>

        <div className="relative mt-10">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-400/30 via-white/10 to-transparent" />

          <div className="flex flex-col gap-6">
            {items.map((it) => (
              <div key={it.range} className="relative pl-10">
                <div className="absolute left-0 top-2 h-7 w-7 rounded-full border border-emerald-400/40 bg-emerald-500/10" />
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{it.range}</div>
                  <div className="mt-2 font-semibold text-slate-100">{it.title}</div>
                  {it.detail ? <div className="mt-1 text-slate-300/80 text-sm">{it.detail}</div> : null}
                  <div className="mt-3 text-sm text-emerald-200/90">{it.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

