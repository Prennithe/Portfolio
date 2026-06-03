import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const groups = [
  { title: 'Programming', items: ['C', 'C++', 'Python', 'Java'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Spring Boot', 'Django'] },
  { title: 'Database', items: ['MongoDB'] },
  { title: 'Tools', items: ['Git', 'VS Code', 'Canva', 'Blender', 'Construct', 'Figma'] },
  { title: 'Core Concepts', items: ['OOPS', 'DSA', 'DAA'] }
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Technical Skills</h2>
        <p className="mt-3 text-slate-300/80">Categorized, recruiter-focused skill grouping.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {groups.map((g) => (
            <PremiumCard key={g.title}>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{g.title}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-200/90">
                    {it}
                  </span>
                ))}
              </div>
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

