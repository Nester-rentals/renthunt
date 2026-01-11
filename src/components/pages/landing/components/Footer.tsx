import { useLanguageStore } from '@/stores/languageStore';
import { landingContent } from '@/data/landing-content';
import { landingTokens } from '@/constants/landing-tokens';

export const Footer = () => {
  const { language } = useLanguageStore();
  const content = landingContent[language].footer;

  return (
    <footer 
      className="w-full bg-white flex flex-col items-start shrink-0"
      style={{ 
        scrollSnapAlign: 'start',
        padding: `${landingTokens.spacing.footer.paddingTop} 0 ${landingTokens.spacing.footer.paddingBottom} ${landingTokens.spacing.footer.paddingLeft}`,
        gap: landingTokens.spacing.footer.gap
      }}
    >
      {/* Heading */}
      <h2 
        className="leading-none"
        style={{
          fontFamily: landingTokens.typography.footer.heading.family,
          fontWeight: landingTokens.typography.footer.heading.weight,
          fontSize: landingTokens.typography.footer.heading.size,
          color: landingTokens.colors.text.slate
        }}
      >
        {content.about}
      </h2>

      {/* Divider */}
      <div 
        style={{ 
          height: '0.125rem',
          width: '13.1875rem',
          backgroundColor: landingTokens.colors.text.tealPrimary
        }}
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
            color: landingTokens.colors.text.slate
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
            color: landingTokens.colors.text.slate
          }}
        >
          {content.whatWeDo}
        </a>
      </div>
    </footer>
  );
};
