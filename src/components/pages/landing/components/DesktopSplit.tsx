import { useNavigate } from 'react-router-dom';
import { PersonaCard } from './PersonaCard';
import { landingContent } from '@/data/landing-content';
import { useLanguageStore } from '@/stores/languageStore';

export const DesktopSplit = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const content = landingContent[language].hero;
  const isRtl = language === 'he';

  return (
    <div 
      className="w-full"
      style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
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
    </div>
  );
};
