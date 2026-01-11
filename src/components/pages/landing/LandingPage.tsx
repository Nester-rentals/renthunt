import { useLanguageStore } from '@/stores/languageStore';
import { TrifectaHero } from './components/TrifectaHero';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useEffect, useRef, useState } from 'react';

export const LandingPage = () => {
  const { direction } = useLanguageStore();
  const [headerHidden, setHeaderHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const personasRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = direction === 'rtl' ? 'he' : 'en';
  }, [direction]);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const currentScrollY = scrollContainer.scrollTop;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling DOWN and past threshold → hide header
        setHeaderHidden(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling UP → reveal header
        setHeaderHidden(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div 
      ref={scrollContainerRef}
      className="h-screen bg-white font-sans flex flex-col overflow-y-scroll"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      <Header hidden={headerHidden} />
      <TrifectaHero ref={personasRef} />
      <Footer />
    </div>
  );
};
