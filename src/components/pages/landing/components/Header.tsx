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
      className="w-full flex justify-center transition-transform duration-500 ease-in-out shrink-0"
      style={{ 
        background: landingTokens.gradients.header,
        direction: isRtl ? 'rtl' : 'ltr',
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)'
      }}
    >
      <div 
        className="w-full flex items-center justify-between"
        style={{
          maxWidth: '90rem',
          padding: `${landingTokens.spacing.header.paddingTop} ${landingTokens.spacing.header.paddingRight} ${landingTokens.spacing.header.paddingBottom} ${landingTokens.spacing.header.paddingLeft}`
        }}
      >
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
              fontSize: `clamp(${landingTokens.typography.logo.size.mobile}, 5vw, ${landingTokens.typography.logo.size.desktop})`,
              color: landingTokens.colors.text.slate
            }}
          >
            {content.brand}
          </h1>
          <p 
            style={{ 
              fontFamily: landingTokens.typography.tagline.family,
              fontWeight: landingTokens.typography.tagline.weight,
              fontSize: `clamp(${landingTokens.typography.tagline.size.mobile}, 2vw, ${landingTokens.typography.tagline.size.desktop})`,
              color: landingTokens.colors.text.tealPrimary
            }}
          >
            {content.tagline}
          </p>
        </div>

        {/* Right: Menu Icon */}
        <div className="flex-shrink-0 flex justify-end" style={{ width: '5.125rem' }}>
          <button 
            className="hover:opacity-80 transition-opacity"
            style={{ color: landingTokens.colors.text.slate }}
          >
            <Menu size={33} strokeWidth={2.5} aria-label="Menu" />
          </button>
        </div>
      </div>
    </header>
  );
};
