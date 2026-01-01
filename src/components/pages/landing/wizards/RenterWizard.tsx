import { useState } from 'react';
import { useLanguageStore } from '@/stores/languageStore';
import { useWinnowingStore } from '@/stores/winnowingStore';
import { winnowingContent } from '@/data/winnowing-content';
import { WizardLayout } from './components/WizardLayout';
import { WizardStep } from './components/WizardStep';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const RenterWizard = () => {
  const { language } = useLanguageStore();
  const { currentStep, setStep, updateRenter } = useWinnowingStore();
  const content = winnowingContent[language].renter;
  const steps = content.steps;
  const TOTAL_STEPS = 2;

  const [email, setEmail] = useState('');

  const handleNext = () => setStep(currentStep + 1);
  const handleBack = () => setStep(Math.max(0, currentStep - 1));

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Email
        return (
          <WizardStep title={steps.email.question} helper={steps.email.helper}>
            <div className="space-y-4">
              <Input 
                type="email"
                placeholder={steps.email.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-lg p-6"
              />
              <Button 
                size="lg" 
                className="w-full text-lg" 
                onClick={() => {
                  updateRenter({ email });
                  handleNext();
                }}
                disabled={!email}
              >
                Next
              </Button>
            </div>
          </WizardStep>
        );
      case 1: // Success
        return (
          <WizardStep title={steps.success.title} helper={steps.success.message}>
            <div className="space-y-6 pt-4">
              <div className="p-6 bg-coral-500/10 border border-coral-500/20 rounded-xl text-center">
                <span className="text-4xl font-bold text-coral-500 block mb-2">♥</span>
                <span className="font-medium text-coral-700 dark:text-coral-400">
                  #142 in Queue
                </span>
              </div>
              <Button 
                size="lg" 
                className="w-full text-lg"
                onClick={() => alert('Shared (Mock)')}
              >
                {steps.success.cta}
              </Button>
            </div>
          </WizardStep>
        );
      default:
        return null;
    }
  };

  return (
    <WizardLayout
      title={content.title}
      subtitle={content.subtitle}
      currentStep={currentStep}
      totalSteps={TOTAL_STEPS}
      onBack={handleBack}
    >
      {renderStep()}
    </WizardLayout>
  );
};
