import { motion } from 'framer-motion';
import { useLanguageStore } from '@/stores/languageStore';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface WizardLayoutProps {
  title: string;
  subtitle: string;
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  children: React.ReactNode;
}

export const WizardLayout = ({
  title,
  subtitle,
  currentStep,
  totalSteps,
  onBack,
  children
}: WizardLayoutProps) => {
  const { direction } = useLanguageStore();
  const navigate = useNavigate();
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col" dir={direction}>
      {/* Header */}
      <header className="h-16 border-b border-border flex items-center px-6 justify-between bg-background/80 backdrop-blur-sm fixed w-full top-0 z-50">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack || (() => navigate('/'))}
            className="rounded-full"
          >
            {direction === 'rtl' ? <ArrowRight /> : <ArrowLeft />}
          </Button>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold">{title}</h1>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="text-sm font-medium text-muted-foreground">
          {currentStep + 1} / {totalSteps}
        </div>
      </header>

      {/* Progress Bar */}
      <div className="fixed top-16 w-full h-1 bg-secondary z-50">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 mt-16 max-w-2xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
};
