import { motion } from 'framer-motion';

interface WizardStepProps {
  children: React.ReactNode;
  title: string;
  helper?: string;
}

export const WizardStep = ({ children, title, helper }: WizardStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full flex flex-col gap-8"
    >
      <div className="space-y-2 text-center md:text-start">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {helper && (
          <p className="text-muted-foreground text-lg">{helper}</p>
        )}
      </div>
      
      <div className="w-full space-y-6">
        {children}
      </div>
    </motion.div>
  );
};
