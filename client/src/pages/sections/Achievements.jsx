import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const achievements = [
  { date: 'November 2024', title: 'Winner – Freshwarite Pitch Fest' },
  { date: 'February 2025', title: 'Shortlisted – SAP Hackfest 2025 State Hub Round' },
  { date: 'April 2025', title: 'Runner-Up – Freshathon Project Expo' },
  { date: 'September 2025', title: 'Department CGPA Topper' },
  { date: 'October 2025', title: 'Vice President – Centre for Innovation' },
  { date: 'December 2025', title: 'Shortlisted – Flipkart Grid 7.0 Challenge' }
];

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Recognition & Leadership</h2>
        <p className="mt-3 text-slate-300/80">Achievements timeline with an emphasis on impact and responsibility.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {achievements.map((a) => (
            <PremiumCard key={a.date}>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{a.date}</div>
              <div className="mt-3 font-semibold text-slate-100">{a.title}</div>
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

