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
    ? landingTokens.colors.renter.buttonBg
    : landingTokens.colors.teal.button;
    
  const buttonText = isRenter 
    ? landingTokens.colors.renter.buttonText
    : landingTokens.colors.text.white;

  const buttonBorder = isRenter
    ? landingTokens.colors.renter.buttonBorder
    : landingTokens.colors.teal.buttonBorder;

  const titleColor = landingTokens.colors.text.white;
  const subtitleColor = landingTokens.colors.text.tealPrimary;

  const titleWeight = isRenter ? landingTokens.typography.persona.title.weightExtraBold : landingTokens.typography.persona.title.weightBlack;
  const subtitleWeight = isRenter ? landingTokens.typography.persona.subtitle.weightMedium : landingTokens.typography.persona.subtitle.weightRegular;

  const textShadowStyle = {
    textShadow: isRenter 
      ? `0 0 0.375rem ${landingTokens.colors.shadow.titleDark}`
      : `0 0 0.8125rem ${landingTokens.colors.shadow.titleDark}`
  };

  const subtitleShadowStyle = {
    textShadow: isRenter
      ? `0 0 0.375rem ${landingTokens.colors.shadow.subtitleLight}`
      : `0 0 0.25rem ${landingTokens.colors.shadow.subtitleMedium}`
  };

  return (
    <div 
      className={cn(
        "relative w-full h-full overflow-hidden cursor-pointer group",
        className
      )}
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
      
      {/* Content Layout - Golden Ratio Structure */}
      <div className="absolute inset-0 z-20 flex flex-col">
        {/* Spacer: 61.8% of height (golden ratio B) */}
        <div style={{ flex: '1.618 0 0' }} />
        
        {/* Content Area: 38.2% of height (golden ratio C) */}
        <div 
          className={cn(
            "flex flex-col w-full",
            isRenter 
              ? "items-center justify-between" 
              : "justify-end",
            isLandlord && "items-start",
            isRealtor && "items-end"
          )}
          style={{ 
            flex: '1 0 0',
            padding: isRenter 
              ? `${landingTokens.spacing.persona.renterPaddingTop} 0 ${landingTokens.spacing.persona.renterPaddingBottom} 0`
              : `0 0 ${landingTokens.spacing.persona.contentPaddingY} 0`,
          }}
        >
          {isRenter ? (
            <>
              {/* Renter Top: Title */}
              <div className="w-full text-center px-[0.625rem]">
                <h2 
                  className="leading-tight tracking-tight w-full"
                  style={{ 
                    fontFamily: landingTokens.typography.persona.title.family,
                    fontWeight: titleWeight,
                    fontSize: landingTokens.typography.persona.title.size,
                    color: titleColor,
                    ...textShadowStyle
                  }}
                >
                  {title}
                </h2>
              </div>

              {/* Renter Bottom: Subtitle + Button */}
              <div 
                className="flex flex-col items-center w-full px-[0.625rem]" 
                style={{ gap: landingTokens.spacing.persona.contentGap }}
              >
                <p 
                  className="leading-relaxed w-full text-center"
                  style={{ 
                    fontFamily: landingTokens.typography.persona.subtitle.family,
                    fontWeight: subtitleWeight,
                    fontSize: landingTokens.typography.persona.subtitle.size,
                    color: subtitleColor,
                    ...subtitleShadowStyle
                  }}
                >
                  {subtitle}
                </p>
                <motion.button
                  className="border transition-all shrink-0"
                  style={{ 
                    fontFamily: landingTokens.typography.button.family,
                    fontWeight: landingTokens.typography.button.weight,
                    fontSize: landingTokens.typography.button.size,
                    padding: `${landingTokens.spacing.button.paddingY} ${landingTokens.spacing.button.paddingX}`,
                    borderRadius: landingTokens.spacing.button.borderRadius,
                    backgroundColor: buttonBg,
                    color: buttonText,
                    borderColor: buttonBorder,
                    boxShadow: `inset 0 0 1.4375rem 0 ${landingTokens.colors.shadow.buttonInset}`
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {cta}
                </motion.button>
              </div>
            </>
          ) : (
            <>
              {/* Landlord/Realtor: Bottom Stack */}
              <div 
                className={cn(
                  "flex flex-col w-full",
                  isLandlord ? "items-start" : "items-end text-right"
                )}
                style={{
                  gap: landingTokens.spacing.persona.textGap,
                  padding: `0 ${isRealtor ? landingTokens.spacing.persona.paddingX : '0'} 0 ${isLandlord ? landingTokens.spacing.persona.paddingX : '0'}`,
                  paddingRight: isLandlord ? landingTokens.spacing.persona.textPaddingX : undefined,
                  paddingLeft: isRealtor ? landingTokens.spacing.persona.textPaddingX : undefined,
                  marginBottom: landingTokens.spacing.persona.contentGap
                }}
              >
                <h2 
                  className="leading-tight tracking-tight w-full"
                  style={{ 
                    fontFamily: landingTokens.typography.persona.title.family,
                    fontWeight: titleWeight,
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
                    fontWeight: subtitleWeight,
                    fontSize: landingTokens.typography.persona.subtitle.size,
                    color: subtitleColor,
                    ...subtitleShadowStyle
                  }}
                >
                  {subtitle}
                </p>
              </div>

              <motion.button
                className="border transition-all shrink-0"
                style={{ 
                  fontFamily: landingTokens.typography.button.family,
                  fontWeight: landingTokens.typography.button.weight,
                  fontSize: landingTokens.typography.button.size,
                  padding: `${landingTokens.spacing.button.paddingY} ${landingTokens.spacing.button.paddingX}`,
                  borderRadius: landingTokens.spacing.button.borderRadius,
                  backgroundColor: buttonBg,
                  color: buttonText,
                  borderColor: buttonBorder,
                  boxShadow: `inset 0 0 1.4375rem 0 ${landingTokens.colors.shadow.buttonInset}`,
                  margin: `0 ${landingTokens.spacing.persona.paddingX}`
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {cta}
              </motion.button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
