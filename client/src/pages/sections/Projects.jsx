import React from 'react';
import SectionReveal from '../../components/SectionReveal.jsx';
import PremiumCard from '../../components/PremiumCard.jsx';

const projects = [
  {
    name: 'Lingua AI Tutor',
    timeline: 'February 2026',
    type: 'Team Project',
    badge: 'Team Project',
    overview:
      'AI-powered language learning platform for real-time conversational practice, personalized feedback, speaking practice, progress tracking, and gamified learning.',
    contributions: [
      'Developed responsive frontend interfaces using React.js, Vite, and Tailwind CSS.',
      'Built pages for speaking practice and progress tracking.',
      'Integrated frontend components with backend APIs.',
      'Supported chatbot interaction workflows and learning analytics visualization.'
    ],
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js APIs', 'Chart.js', 'Web Speech API']
  },
  {
    name: 'ChurnGuard',
    timeline: 'December 2025',
    type: 'Team Project',
    badge: 'Team Project',
    overview:
      'AI-powered customer churn prediction platform with analytics dashboards and business insight generation.',
    contributions: [
      'Led the development team.',
      'Developed the frontend analytics dashboard.',
      'Created churn visualization interfaces.',
      'Performed data cleaning and exploratory data analysis using Python.',
      'Assisted in preparing datasets for machine learning workflows.'
    ],
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Chart.js', 'Git']
  },
  {
    name: 'Serena AI',
    timeline: 'March 2025',
    type: 'Team Project',
    badge: 'Team Project',
    overview:
      'AI assistant prototype for stress detection using facial emotion recognition.',
    contributions: [
      'Led the project team.',
      'Built the frontend using React.js.',
      'Designed emotional feedback visualization interfaces.',
      'Assisted backend workflow integration for emotion-detection outputs.'
    ],
    technologies: ['React.js', 'Python', 'OpenCV', 'TensorFlow', 'Node.js']
  },
  {
    name: 'Autonomous Sand Excavation Rover',
    timeline: 'November 2024',
    type: 'Team Project',
    badge: 'Team Project',
    overview:
      'Autonomous rover developed for the IIT Madras Caterpillar Autonomy Challenge.',
    contributions: [
      'Contributed to rover software subsystem development.',
      'Implemented pathfinding and navigation algorithms.',
      'Assisted in integration with rover control modules.',
      'Worked on autonomous movement logic.'
    ],
    technologies: ['ROS', 'Pathfinding Algorithms', 'Navigation Systems']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionReveal>
        <h2 className="font-serif text-3xl">Projects</h2>
        <p className="mt-3 text-slate-300/80">All showcased projects are team efforts with clear individual contributions.</p>

        <div className="mt-10 flex flex-col gap-5">
          {projects.map((p) => (
            <PremiumCard key={p.name} hover>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-xl text-slate-100">{p.name}</h3>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200/95">
                      {p.badge}
                    </span>
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-300/70">{p.timeline}</div>
                </div>
              </div>

              <div className="mt-4 text-sm text-slate-300/80 leading-relaxed">
                <span className="text-slate-100 font-medium">Overview:</span> {p.overview}
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">My Contributions</div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-slate-300/80">
                    {p.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-300/70">Technologies Used</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.technologies.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-200/90">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </PremiumCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

