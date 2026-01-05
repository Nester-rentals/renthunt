import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { landingTokens } from '@/constants/landing-tokens';

interface PersonaCardProps {
  variant: 'landlord' | 'renter' | 'realtor';
  title: string;
  subtitle: string;
  cta: string;
  bgImageDefault: string;
  bgImageHover: string;
  onClick?: () => void;
  className?: string;
}

export const PersonaCard = ({
  variant,
  title,
  subtitle,
  cta,
  bgImageDefault,
  bgImageHover,
  onClick,
  className,
}: PersonaCardProps) => {
  const isRenter = variant === 'renter';
  const isLandlord = variant === 'landlord';
  const isRealtor = variant === 'realtor';

  const buttonBg = isRenter 
    ? landingTokens.colors.coral.dark 
    : landingTokens.colors.teal.dark;
    
  const buttonText = isRenter 
    ? landingTokens.colors.coral.light 
    : 'white';

  const titleColor = landingTokens.colors.coral.cream;
  const subtitleColor = landingTokens.colors.coral.dark;

  const textShadowStyle = {
    textShadow: isRenter 
      ? '0px 0px 6px #664944'
      : '0px 0px 13px #664944'
  };

  const subtitleShadowStyle = {
    textShadow: isRenter
      ? '0px 0px 6px #e3aba3'
      : '0px 0px 4px #437c97'
  };

  // Figma padding specs per variant
  const cardPadding = isRenter 
    ? 'px-[10px] py-0' 
    : 'pt-[90px] pb-0 px-[10px]';

  return (
    <div 
      className={cn(
        "relative w-full h-full min-h-px min-w-px overflow-hidden cursor-pointer group flex flex-col items-start justify-end",
        cardPadding,
        className
      )}
      style={{ flex: '1 0 0' }}
      onClick={onClick}
    >
      {/* Background Images */}
      <img 
        src={bgImageDefault}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out group-hover:opacity-0 pointer-events-none"
      />
      <img 
        src={bgImageHover}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none"
      />
      
      {/* Content Layout - Different structure per variant */}
      <div 
        className={cn(
          "relative z-20 flex flex-col min-h-px min-w-px w-full",
          isRenter 
            ? "items-center justify-between pt-[20px] pb-[50px]" 
            : "gap-[30px] justify-end py-[40px]",
          isLandlord && "items-start pl-[10px]",
          isRealtor && "items-end pr-[10px]"
        )}
        style={{ flex: '1 0 0' }}
      >
        {/* Text Section */}
        <div 
          className={cn(
            "flex flex-col w-full",
            isRenter 
              ? "items-center text-center justify-between min-h-px min-w-px px-[10px] py-[30px]" 
              : "gap-[10px]",
            isLandlord && "items-start pl-[10px] pr-[180px]",
            isRealtor && "items-end pr-[10px] pl-[180px] text-right"
          )}
          style={isRenter ? { flex: '1 0 0' } : undefined}
        >
          <h2 
            className="leading-tight tracking-tight w-full"
            style={{ 
              fontFamily: landingTokens.typography.persona.title.family,
              fontWeight: landingTokens.typography.persona.title.weight,
              fontSize: landingTokens.typography.persona.title.size,
              color: titleColor,
              ...textShadowStyle
            }}
          >
            {title}
          </h2>
          
          <p 
            className="leading-relaxed w-full"
            style={{ 
              fontFamily: landingTokens.typography.persona.subtitle.family,
              fontWeight: isRenter ? 500 : landingTokens.typography.persona.subtitle.weight,
              fontSize: landingTokens.typography.persona.subtitle.size,
              color: subtitleColor,
              ...subtitleShadowStyle
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Button */}
        <motion.button
          className="px-[20px] py-[10px] rounded-[10px] border transition-all shrink-0"
          style={{ 
            fontFamily: landingTokens.typography.button.family,
            fontWeight: landingTokens.typography.button.weight,
            fontSize: landingTokens.typography.button.size,
            backgroundColor: buttonBg,
            color: buttonText,
            borderColor: isRenter ? landingTokens.colors.coral.light : 'rgba(118,176,197,0.93)',
            boxShadow: isRenter 
              ? '0px 0px 23px 0px #437c97' 
              : '0px 0px 23px 0px rgba(227,171,163,0.65)'
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {cta}
        </motion.button>
      </div>
    </div>
  );
};
