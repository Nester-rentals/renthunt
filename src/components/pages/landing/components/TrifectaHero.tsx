import { useNavigate } from 'react-router-dom';
import { PersonaCard } from './PersonaCard';
import { landingContent } from '@/data/landing-content';
import { useLanguageStore } from '@/stores/languageStore';
import { useEffect, useState } from 'react';

export const TrifectaHero = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const content = landingContent[language].hero;
  const isRtl = language === 'he';
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      className="w-full"
      style={{ 
        display: 'grid',
        gridTemplateColumns: isDesktop ? 'repeat(3, 1fr)' : '1fr',
        gridTemplateRows: isDesktop ? '1fr' : 'repeat(3, 1fr)',
        height: 'calc(100vh - 80px - 160px)',
        marginTop: '80px'
      }}
    >
      <PersonaCard
        title={content.landlord.title}
        subtitle={content.landlord.subtitle}
        cta={content.landlord.cta}
        bgImageDefault="/images/hero/hero_apt_2_baseline_empty.png"
        bgImageHover="/images/hero/hero_apt_2_baseline_staged.png"
        isRtl={isRtl}
        onClick={() => navigate('/join/landlord')}
      />
      <PersonaCard
        title={content.realtor.title}
        subtitle={content.realtor.subtitle}
        cta={content.realtor.cta}
        bgImageDefault="/images/hero/hero_apt_1_baseline_empty.png"
        bgImageHover="/images/hero/hero_apt_1_baseline_staged.png"
        isRtl={isRtl}
        onClick={() => navigate('/join/realtor')}
      />
      <PersonaCard
        title={content.renter.title}
        subtitle={content.renter.subtitle}
        cta={content.renter.cta}
        bgImageDefault="/images/hero/hero_apt_3_baseline_empty.png"
        bgImageHover="/images/hero/hero_apt_3_baseline_staged.png"
        isRtl={isRtl}
        onClick={() => navigate('/join/renter')}
      />
    </section>
  );
};
