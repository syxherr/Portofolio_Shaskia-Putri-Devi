import './styles/globals.css';
import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';

import Home from './components/sections/Home/Home';
import Projects from './components/sections/Projects/ProjectCarousel';
import Skills from './components/sections/Skills/Skills';
import Experience from './components/sections/Experience/Experience';
import Contact from './components/sections/Contact/Contact';
import Landing from './components/sections/Landing/Landing';

import ScrollIndicator from './styles/Animation/ScrollIndicator';
import Particles from './styles/Animation/Particles/Particles';

function toggleTheme() {
  const light = document.documentElement.classList.toggle('light');

  try {
    localStorage.setItem('theme', light ? 'light' : 'dark');
  } catch {
  }
}

const SHOW_LANDING = false;

// set true untuk menampilkan tombol light mode lagi
const SHOW_THEME_TOGGLE = false;

export default function App() {
  const [showLanding, setShowLanding] = useState(() => {
    try {
      return SHOW_LANDING && !localStorage.getItem('hasVisited');
    } catch {
      return SHOW_LANDING;
    }
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      allowNestedScroll: true,
    });

    return () => lenis.destroy();
  }, []);

  const handleContinue = () => {
    try {
      localStorage.setItem('hasVisited', 'true');
    } catch {
    }

    setShowLanding(false);
  };

  if (showLanding) {
    return <Landing onContinue={handleContinue} />;
  }

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
        }}
      >
        <Particles
          particleColors={['#ffffff', '#a855f7', '#ffffff']}
          particleCount={260}
          particleBaseSize={120}
          glow={0.9}
          depthOfField={0.55}
          clickBurst={false}
        />
      </div>

      <ScrollIndicator />

      <Header />

      <main>
        <Home />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {SHOW_THEME_TOGGLE && (
        <button
          type="button"
          className="themeBtn"
          onClick={toggleTheme}
          aria-label="Toggle light mode"
        >
          ◐
        </button>
      )}
    </>
  );
}