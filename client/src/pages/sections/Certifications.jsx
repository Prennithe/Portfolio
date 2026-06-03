import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const certs = [
  {
    date: 'November 2024',
    items: ['Matlab Onramp – MathWorks', 'NIELIT Bootcamp on Artificial Intelligence']
  },
  {
    date: 'May 2025',
    items: ['C Training Completion – IIT Bombay']
  },
  {
    date: 'August 2025',
    items: ['Cpp Training Completion – IIT Bombay', 'Problem Solving Using C – NPTEL']
  },
  {
    date: 'September 2025',
    items: ['Introduction to SQL – Sololearn']
  },
  {
    date: 'October 2025',
    items: ['SQL Basics – HackerRank']
  },
  {
    date: 'December 2025',
    items: ['Introduction to Java – Sololearn', 'Programming in Modern C++ – NPTEL']
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Continuous Learning</h2>
        <p className="mt-3 text-slate-300/80">Interactive certification timeline, built for recruiter clarity.</p>

        <div className="mt-10 grid gap-4">
          {certs.map((c) => (
            <PremiumCard key={c.date} hover={false}>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{c.date}</div>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-300/80">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

