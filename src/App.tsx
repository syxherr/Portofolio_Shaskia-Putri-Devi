import './styles/globals.css';
import { useState, } from "react";
import Header from './components/layout/Header/Header';
import Home from './components/sections/Home/Home';
// import Organization from './components/sections/Organization/Organization';
import Projects from './components/sections/Projects/ProjectCarousel';
import Skills from './components/sections/Skills/Skills';
import Experience from './components/sections/Experience/Experience';
import Contact from './components/sections/Contact/Contact';
import Footer from './components/layout/Footer/Footer';
import Landing from './components/sections/Landing/Landing';
import ScrollIndicator from './styles/Animation/ScrollIndicator';
import Particles from './styles/Animation/Particles/Particles';

// ubah
const SHOW_LANDING = false;

export default function App() {
  const [showLanding, setShowLanding] = useState(() => {
    return SHOW_LANDING && !localStorage.getItem('hasVisited');
  })

  const handleContinue = () => {
    localStorage.setItem('hasVisited', 'true');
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
      <Home />
      <Experience />
      {/* <Organization /> */}
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}