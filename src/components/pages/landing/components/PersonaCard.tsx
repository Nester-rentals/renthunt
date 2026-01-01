import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PersonaCardProps {
  title: string;
  subtitle: string;
  cta: string;
  bgImageDefault: string;
  bgImageHover: string;
  onClick?: () => void;
  className?: string;
  isRtl?: boolean;
}

export const PersonaCard = ({
  title,
  subtitle,
  cta,
  bgImageDefault,
  bgImageHover,
  onClick,
  className,
  isRtl = false
}: PersonaCardProps) => {
  return (
    <div 
      className={cn(
        "relative w-full h-full min-h-0 overflow-hidden cursor-pointer group",
        className
      )}
      onClick={onClick}
    >
      {/* Background Images - Crop bottom 10% */}
      <img 
        src={bgImageDefault}
        alt=""
        className="absolute top-0 left-0 w-full h-[110%] object-cover object-top transition-opacity duration-700 ease-in-out group-hover:opacity-0"
      />
      <img 
        src={bgImageHover}
        alt=""
        className="absolute top-0 left-0 w-full h-[110%] object-cover object-top opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
      />
      
      {/* Dark Overlay - Golden ratio gradient */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 38.2%, rgba(0,0,0,0.1) 61.8%, rgba(0,0,0,0.05) 100%)'
        }}
      />
      
      {/* Content - Positioned at golden ratio point (top of bottom 38.2%) */}
      <div 
        className={cn(
          "absolute left-0 right-0 z-20 flex flex-col p-4 md:p-6",
          isRtl ? "items-end text-right" : "items-start text-left"
        )}
        style={{ top: '61.8%' }}
      >
        <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white mb-1 md:mb-2 leading-tight tracking-tight drop-shadow-lg font-serif">
          {title}
        </h2>
        <p className="text-xs md:text-sm text-white/90 font-medium drop-shadow-md max-w-xs leading-relaxed mb-3 md:mb-4">
          {subtitle}
        </p>
        <motion.button
          className="px-4 py-2 md:px-5 md:py-2.5 rounded-full font-bold text-xs tracking-wide uppercase bg-white text-black shadow-xl hover:bg-neutral-100 transition-colors"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          {cta}
        </motion.button>
      </div>
    </div>
  );
};
