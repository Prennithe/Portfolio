import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const experiences = [
  {
    date: 'December 2025',
    role: 'Artificial Intelligence & Data Analytics Intern',
    org: 'National Institute of Electronics and Information Technology (NIELIT), Calicut',
    description:
      'Completed intensive training in Artificial Intelligence, Data Analytics, Machine Learning Fundamentals, Python Programming, Data Visualization, and Django Web Development.',
    bullets: ['Data preprocessing', 'Exploratory Data Analysis', 'Visualization', 'Machine Learning concepts', 'Django-based web applications']
  },
  {
    date: 'May 2025 – Present',
    role: 'Vice President',
    org: 'Centre for Innovation',
    description:
      'Leading innovation initiatives, promoting technical participation, encouraging project development, supporting hackathons, and fostering a culture of innovation among students.',
    bullets: []
  }
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Experience</h2>
        <p className="mt-3 text-slate-300/80">Leadership and technical execution across AI and product delivery.</p>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {experiences.map((e) => (
            <PremiumCard key={e.date} className="h-full">
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">{e.date}</div>
              <div className="mt-2 font-semibold text-slate-100">{e.role}</div>
              <div className="mt-1 text-sm text-slate-300/80">{e.org}</div>
              <div className="mt-4 text-sm text-slate-300/80 leading-relaxed">{e.description}</div>
              {e.bullets.length ? (
                <ul className="mt-4 list-disc pl-5 text-sm text-slate-300/80">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

