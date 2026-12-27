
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

// ubah tema
function toggleTheme() {
  const light = document.documentElement.classList.toggle('light');

  try {
    localStorage.setItem('theme', light ? 'light' : 'dark');
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

// Konfigurasi landing page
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

  // Smooth scrolling menggunakan Lenis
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

  // Lanjut dari landing page
  const handleContinue = () => {
    try {
      localStorage.setItem('hasVisited', 'true');
    } catch {
      // Tetap lanjut meskipun localStorage tidak tersedia
    }

    setShowLanding(false);
  };

  // Tampilkan landing page jika diperlukan
  if (showLanding) {
    return <Landing onContinue={handleContinue} />;
  }

  return (
    <>
      {/* Background particles */}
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

      {/* Scroll indicator */}
      <ScrollIndicator />

      {/* Header */}
      <Header />

      {/* Main sections */}
      <main>
        <Home />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Theme toggle */}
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
