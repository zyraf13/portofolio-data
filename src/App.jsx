import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGallery from './components/WorkGallery';
import WhatICanDo from './components/WhatICanDo';
import About from './components/About';
import Awards from './components/Awards';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ProjectsArchive from './components/ProjectsArchive';
import MessageDrawer from './components/MessageDrawer';
import FloatingWidgets from './components/FloatingWidgets';
import PixelCats from './components/PixelCats';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [view, setView] = useState('home');
  const [messageOpen, setMessageOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const saved = localStorage.getItem('salman_theme');
    const initialDark = saved ? saved === 'dark' : true;
    setIsDark(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
  }, []);

  const handleToggleTheme = (event) => {
    const nextDark = !isDark;

    const applyTheme = () => {
      setIsDark(nextDark);
      document.documentElement.classList.toggle('dark', nextDark);
      try {
        localStorage.setItem('salman_theme', nextDark ? 'dark' : 'light');
      } catch {
        // ignore storage failure
      }
    };

    const rect = event?.currentTarget?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 32;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (document.startViewTransition) {
      const transition = document.startViewTransition(applyTheme);
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    } else {
      applyTheme();
    }
  };

  const handleNavigate = (targetView, sectionId) => {
    if (targetView !== view) {
      setView(targetView);
      setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Spring-smoothed top scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-ink origin-left z-[60]"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        view={view}
        onNavigate={handleNavigate}
      />

      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <WorkGallery onOpenArchive={() => handleNavigate('archive', 'technical')} />
            <WhatICanDo />
            <About />
            <Awards />
            <Experience />
            <Contact onOpenMessage={() => setMessageOpen(true)} />
          </>
        ) : (
          <ProjectsArchive
            onBackHome={() => handleNavigate('home', 'work')}
            onOpenContact={() => {
              handleNavigate('home', 'contact');
              setTimeout(() => setMessageOpen(true), 350);
            }}
          />
        )}
      </main>

      <PixelCats />
      <FloatingWidgets />
      <MessageDrawer isOpen={messageOpen} onClose={() => setMessageOpen(false)} />
    </div>
  );
}

export default App;
