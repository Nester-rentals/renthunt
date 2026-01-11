import { forwardRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PersonaCard } from './PersonaCard';
import { landingContent } from '@/data/landing-content';
import { useLanguageStore } from '@/stores/languageStore';

export const TrifectaHero = forwardRef<HTMLElement>((_, ref) => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const content = landingContent[language].hero;
  
  return (
    <section 
      ref={ref}
      className="w-full min-h-screen flex portrait:flex-col landscape:flex-row items-stretch justify-between"
      style={{ 
        scrollSnapAlign: 'start',
        flex: '1 0 0'
      }}
    >
      {/* Landlord - Landscape: 1st, Portrait: 2nd */}
      <div className="w-full landscape:w-auto portrait:order-2 landscape:order-1" style={{ flex: '1 0 0', minHeight: 0 }}>
        <PersonaCard
          variant="landlord"
          title={content.landlord.title}
          subtitle={content.landlord.subtitle}
          cta={content.landlord.cta}
          bgImageDefault="/images/hero/hero_apt_2_baseline_empty.png"
          bgImageHover="/images/hero/hero_apt_2_baseline_staged.png"
          onClick={() => navigate('/join/landlord')}
        />
      </div>

      {/* Renter - Landscape: 2nd, Portrait: 1st */}
      <div className="w-full landscape:w-auto portrait:order-1 landscape:order-2" style={{ flex: '1 0 0', minHeight: 0 }}>
        <PersonaCard
          variant="renter"
          title={content.renter.title}
          subtitle={content.renter.subtitle}
          cta={content.renter.cta}
          bgImageDefault="/images/hero/hero_apt_3_baseline_empty.png"
          bgImageHover="/images/hero/hero_apt_3_baseline_staged.png"
          onClick={() => navigate('/join/renter')}
        />
      </div>

      {/* Realtor - Landscape: 3rd, Portrait: 3rd */}
      <div className="w-full landscape:w-auto portrait:order-3 landscape:order-3" style={{ flex: '1 0 0', minHeight: 0 }}>
        <PersonaCard
          variant="realtor"
          title={content.realtor.title}
          subtitle={content.realtor.subtitle}
          cta={content.realtor.cta}
          bgImageDefault="/images/hero/hero_apt_1_baseline_empty.png"
          bgImageHover="/images/hero/hero_apt_1_baseline_staged.png"
          onClick={() => navigate('/join/realtor')}
        />
      </div>
    </section>
  );
});

TrifectaHero.displayName = 'TrifectaHero';
