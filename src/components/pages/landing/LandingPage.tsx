import { useLanguageStore } from '@/stores/languageStore';
import { TrifectaHero } from './components/TrifectaHero';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useEffect } from 'react';

export const LandingPage = () => {
  const { direction } = useLanguageStore();

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = direction === 'rtl' ? 'he' : 'en';
  }, [direction]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <TrifectaHero />
      <Footer />
    </div>
  );
};
