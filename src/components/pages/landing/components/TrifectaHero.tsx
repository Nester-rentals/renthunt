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
      className="w-full h-screen flex flex-col md:flex-row items-center justify-between min-h-screen"
      style={{ scrollSnapAlign: 'start' }}
    >
      {/* Landlord - Desktop: 1st, Mobile: 2nd */}
      <div className="h-full w-full md:w-auto order-2 md:order-1" style={{ flex: '1 0 0' }}>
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

      {/* Renter - Desktop: 2nd, Mobile: 1st */}
      <div className="h-full w-full md:w-auto order-1 md:order-2" style={{ flex: '1 0 0' }}>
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

      {/* Realtor - Desktop: 3rd, Mobile: 3rd */}
      <div className="h-full w-full md:w-auto order-3 md:order-3" style={{ flex: '1 0 0' }}>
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
