import { LanguageToggle } from './LanguageToggle';
import { landingContent } from '@/data/landing-content';
import { useLanguageStore } from '@/stores/languageStore';
import { landingTokens } from '@/constants/landing-tokens';
import { Menu } from 'lucide-react';

interface HeaderProps {
  hidden?: boolean;
}

export const Header = ({ hidden = false }: HeaderProps) => {
  const { language } = useLanguageStore();
  const content = landingContent[language].nav;
  const isRtl = language === 'he';

  return (
    <header 
      className="w-full flex justify-center fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-in-out"
      style={{ 
        background: landingTokens.gradients.header,
        direction: isRtl ? 'rtl' : 'ltr',
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)'
      }}
    >
      <div className="w-full max-w-[1440px] px-[20px] md:px-[50px] py-[15px] pb-[35px] flex items-center justify-between">
        {/* Left: Language Toggle */}
        <div className="flex-shrink-0">
          <LanguageToggle />
        </div>

        {/* Center: Logo */}
        <div className="flex flex-col items-center justify-center text-center">
          <h1 
            className="leading-none tracking-tight"
            style={{ 
              fontFamily: landingTokens.typography.logo.family,
              fontWeight: landingTokens.typography.logo.weight,
              fontSize: 'clamp(38px, 5vw, 68px)',
              color: landingTokens.colors.slate
            }}
          >
            {content.brand}
          </h1>
          <p 
            className="mt-1 hidden md:block"
            style={{ 
              fontFamily: landingTokens.typography.tagline.family,
              fontWeight: landingTokens.typography.tagline.weight,
              fontSize: 'clamp(13px, 2vw, 28px)',
              color: landingTokens.colors.coral.dark
            }}
          >
            {content.tagline}
          </p>
        </div>

        {/* Right: Menu Icon */}
        <div className="flex-shrink-0 w-[82px] flex justify-end">
          <button 
            className="hover:opacity-80 transition-opacity"
            style={{ color: landingTokens.colors.slate }}
          >
            <Menu size={33} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
};
