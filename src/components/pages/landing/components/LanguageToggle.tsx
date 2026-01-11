import { useLanguageStore } from '@/stores/languageStore';
import { landingTokens } from '@/constants/landing-tokens';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <div className="flex items-center h-full" style={{ gap: landingTokens.spacing.languageToggle.gap }} dir="ltr">
      {/* English */}
      <div 
        onClick={() => language !== 'en' && toggleLanguage()}
        className={`flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${language === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        <span className="text-white font-[Miriam_Libre] leading-normal" style={{ fontSize: '0.75rem', marginBottom: '-0.25rem' }}>eng</span>
        <span className="leading-none" style={{ fontSize: '1.625rem' }}>🇺🇸</span>
      </div>

      {/* Divider */}
      <div className="bg-white/30" style={{ height: landingTokens.spacing.languageToggle.dividerHeight, width: '0.0625rem' }} />

      {/* Hebrew */}
      <div 
        onClick={() => language !== 'he' && toggleLanguage()}
        className={`flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${language === 'he' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        <span className="text-white font-[Miriam_Libre] leading-normal" style={{ fontSize: '0.75rem', marginBottom: '-0.25rem' }}>heb</span>
        <span className="leading-none" style={{ fontSize: '1.625rem' }}>🇮🇱</span>
      </div>
    </div>
  );
};
