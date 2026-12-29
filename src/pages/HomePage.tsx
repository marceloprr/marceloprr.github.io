import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Education } from '../components/sections/Education';
import { EngineeringImpact } from '../components/sections/EngineeringImpact';
import { Experience } from '../components/sections/Experience';
import { Hero } from '../components/sections/Hero';
import { Projects } from '../components/sections/Projects';
import { Skills } from '../components/sections/Skills';
import { profile } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: profile.seo.title,
    description: profile.seo.description,
    path: '/',
    type: 'profile',
  });

  return (
    <>
      <Hero />
      <EngineeringImpact />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
