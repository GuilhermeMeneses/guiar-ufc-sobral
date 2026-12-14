import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import TechnologySection from './components/TechnologySection';
import RoadmapSection from './components/RoadmapSection';
import TeamSection from './components/TeamSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Snappy Hero entrance suited for live auditorium presentation
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Fluid, fast scroll-triggered entrances so rapid scrolling never lags behind
      gsap.utils.toArray('.reveal-up').forEach((element) => {
        gsap.from(element, {
          y: 18,
          opacity: 0,
          duration: 0.44,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 95%',
            once: true,
          },
        });
      });

      // Roadmap horizontal progress line animation
      const trackProgress = document.querySelector('.roadmap-track-progress');
      if (trackProgress) {
        gsap.from(trackProgress, {
          scaleX: 0,
          duration: 0.72,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.roadmap-wrapper',
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <TechnologySection />
        <RoadmapSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
