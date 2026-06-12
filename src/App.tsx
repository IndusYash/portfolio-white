import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Systems from './components/Systems';
import Projects from './components/Projects';
import Artifacts from './components/Artifacts';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-light-bg text-light-text selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main>
        <Hero />
        <Systems />
        <Projects />
        <Artifacts />
        <Experience />
        <Contact />
      </main>
    </div>
  );
};

export default App;
