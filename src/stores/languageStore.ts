import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Language = 'en' | 'he';
type Direction = 'ltr' | 'rtl';

interface LanguageState {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      direction: 'ltr',
      setLanguage: (lang) => 
        set({ 
          language: lang, 
          direction: lang === 'he' ? 'rtl' : 'ltr' 
        }),
      toggleLanguage: () => 
        set((state) => {
          const newLang = state.language === 'en' ? 'he' : 'en';
          return {
            language: newLang,
            direction: newLang === 'he' ? 'rtl' : 'ltr'
          };
        }),
    }),
    {
      name: 'nester-language-storage',
    }
  )
);
