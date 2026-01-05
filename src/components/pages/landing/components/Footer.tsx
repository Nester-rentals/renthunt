import { useLanguageStore } from '@/stores/languageStore';
import { landingContent } from '@/data/landing-content';
import { landingTokens } from '@/constants/landing-tokens';

export const Footer = () => {
  const { language } = useLanguageStore();
  const content = landingContent[language].footer;

  return (
    <footer 
      className="w-full bg-white px-[20px] md:px-[70px] py-[30px] pb-[40px] flex flex-col items-start gap-[20px]"
      style={{ scrollSnapAlign: 'start' }}
    >
      {/* Heading */}
      <h2 
        className="leading-none"
        style={{
          fontFamily: landingTokens.typography.footer.heading.family,
          fontWeight: landingTokens.typography.footer.heading.weight,
          fontSize: landingTokens.typography.footer.heading.size,
          color: landingTokens.colors.slate
        }}
      >
        {content.about}
      </h2>

      {/* Divider */}
      <div 
        className="h-[2px] w-[211px]"
        style={{ backgroundColor: landingTokens.colors.coral.dark }}
      />

      {/* Links */}
      <div className="flex flex-col gap-2">
        <a 
          href="#" 
          className="hover:underline"
          style={{
            fontFamily: landingTokens.typography.footer.link.family,
            fontWeight: landingTokens.typography.footer.link.weight,
            fontSize: landingTokens.typography.footer.link.size,
            color: landingTokens.colors.slate
          }}
        >
          {content.whoWeAre}
        </a>
        <a 
          href="#" 
          className="hover:underline"
          style={{
            fontFamily: landingTokens.typography.footer.link.family,
            fontWeight: landingTokens.typography.footer.link.weight,
            fontSize: landingTokens.typography.footer.link.size,
            color: landingTokens.colors.slate
          }}
        >
          {content.whatWeDo}
        </a>
      </div>
    </footer>
  );
};
