import { useLanguageStore } from '@/stores/languageStore';
import { TrifectaHero } from './components/TrifectaHero';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useEffect, useRef, useState } from 'react';

export const LandingPage = () => {
  const { direction } = useLanguageStore();
  const [headerHidden, setHeaderHidden] = useState(false);
  const personasRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = direction === 'rtl' ? 'he' : 'en';
  }, [direction]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeaderHidden(entry.intersectionRatio > 0.95);
        }
      },
      { threshold: [0, 0.5, 0.95, 1] }
    );
    
    if (personasRef.current) {
      observer.observe(personasRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      className="h-screen bg-white font-sans overflow-y-scroll"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      <Header hidden={headerHidden} />
      <TrifectaHero ref={personasRef} />
      <Footer />
    </div>
  );
};
