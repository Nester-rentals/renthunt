import { useLanguageStore } from '@/stores/languageStore';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <div className="flex items-center gap-[15px] h-full" dir="ltr">
      {/* English */}
      <div 
        onClick={() => language !== 'en' && toggleLanguage()}
        className={`flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${language === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        <span className="text-[12px] text-white font-[Miriam Libre] mb-[-4px]">eng</span>
        <span className="text-[26px] leading-none">🇺🇸</span>
      </div>

      {/* Divider */}
      <div className="h-[45px] w-[1px] bg-white/30" />

      {/* Hebrew */}
      <div 
        onClick={() => language !== 'he' && toggleLanguage()}
        className={`flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${language === 'he' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        <span className="text-[12px] text-white font-[Miriam Libre] mb-[-4px]">heb</span>
        <span className="text-[26px] leading-none">🇮🇱</span>
      </div>
    </div>
  );
};
