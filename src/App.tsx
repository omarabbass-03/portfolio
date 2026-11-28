import { useEffect } from 'react';
import { portfolio } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { profile, github, skills, projects, experience, education, courses } = portfolio;

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, [profile.name, profile.role]);

  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About paragraphs={profile.about} location={profile.location} languages={profile.languages} />
        <Skills groups={skills} />
        <Projects projects={projects} github={github} />
        <ExperienceTimeline items={experience} />
        <Education degrees={education} courses={courses} />
        <Contact email={profile.email} socials={profile.socials} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}
