import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <div className="flex flex-col gap-8">
          <div>
            <p className="font-serif text-3xl">Driven By Innovation</p>
            <p className="mt-3 text-slate-300/80 leading-relaxed max-w-3xl">
              I am a Computer Science and Business Systems undergraduate at Sri Eshwar College of Engineering with
              a strong interest in Artificial Intelligence, Full Stack Development, Data Analytics, and Software
              Engineering.
              <br />
              <br />
              I enjoy transforming ideas into practical solutions through technology. My experience spans web
              development, AI-powered applications, autonomous systems, data analytics, and technical leadership.
              <br />
              <br />
              Beyond development, I actively participate in hackathons, innovation programs, technical competitions,
              and coding platforms to continuously improve my engineering and problem-solving abilities.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <PremiumCard>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Academic Excellence</div>
              <div className="mt-2 font-serif text-3xl text-slate-100">CGPA 8.94</div>
            </PremiumCard>
            <PremiumCard>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Technical Leadership</div>
              <div className="mt-2 font-serif text-3xl text-slate-100">VP, Centre for Innovation</div>
            </PremiumCard>
            <PremiumCard>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Competitive Programming</div>
              <div className="mt-2 font-serif text-3xl text-slate-100">1000+ Problems Solved</div>
            </PremiumCard>
            <PremiumCard>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Project Development</div>
              <div className="mt-2 font-serif text-3xl text-slate-100">AI & Full Stack Solutions</div>
            </PremiumCard>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

