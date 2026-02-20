import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Fitness } from './sections/Fitness';
import { Contact } from './sections/Contact';
import { Reveal } from './components/Reveal';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <div className="content">
        <Hero />
        <Reveal width="100%">
          <About />
        </Reveal>
        <Reveal width="100%">
          <Education />
        </Reveal>
        <Reveal width="100%">
          <Skills />
        </Reveal>
        <Reveal width="100%">
          <Projects />
        </Reveal>
        <Reveal width="100%">
          <Fitness />
        </Reveal>
        <Reveal width="100%">
          <Contact />
        </Reveal>
      </div>
    </>
  );
}

export default App;
