import React from 'react';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Journey from './sections/Journey.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Coding from './sections/Coding.jsx';
import Certifications from './sections/Certifications.jsx';
import Achievements from './sections/Achievements.jsx';
import Resume from './sections/Resume.jsx';
import Contact from './sections/Contact.jsx';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Journey />
      <Experience />
      <Projects />
      <Skills />
      <Coding />
      <Certifications />
      <Achievements />
      <Resume />
      <Contact />
    </div>
  );
}

