import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const cards = [
  {
    title: 'SkillRack',
    stats: ['1000+ Problems Solved', '230+ Bronze']
  },
  {
    title: 'LeetCode',
    stats: ['100+ Problems', 'Max Rating:1450', 'Username: prennithe_sg']
  },
  {
    title: 'CodeChef',
    stats: ['140+ Problems Solved', 'Username: prennithe sg']
  }
];

export default function Coding() {
  return (
    <section id="coding" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Problem Solving Journey</h2>
        <p className="mt-3 text-slate-300/80">Consistent practice with measurable coding performance.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <PremiumCard key={c.title}>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{c.title}</div>
              <div className="mt-3 space-y-2">
                {c.stats.map((s) => (
                  <div key={s} className="text-sm text-slate-200/90">• {s}</div>
                ))}
              </div>
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

