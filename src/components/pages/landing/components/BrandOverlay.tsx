import { motion } from 'framer-motion';
import { useLanguageStore } from '@/stores/languageStore';
import { landingContent } from '@/data/landing-content';

export const BrandOverlay = () => {
  const { language } = useLanguageStore();
  const content = landingContent[language].nav;

  return (
    <motion.div 
      className="fixed top-8 left-1/2 -translate-x-1/2 z-40 text-center pointer-events-none text-white w-full px-4 drop-shadow-lg"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
    >
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-3 font-serif">
        {content.brand}
      </h1>
      <p className="text-xs md:text-sm font-medium uppercase tracking-[0.25em] opacity-90">
        {content.tagline}
      </p>
    </motion.div>
  );
};
