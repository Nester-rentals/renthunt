import { useState } from 'react';
import { useLanguageStore } from '@/stores/languageStore';
import { useWinnowingStore } from '@/stores/winnowingStore';
import { winnowingContent } from '@/data/winnowing-content';
import { WizardLayout } from './components/WizardLayout';
import { WizardStep } from './components/WizardStep';
import { OptionCard } from './components/OptionCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export const LandlordWizard = () => {
  const { language } = useLanguageStore();
  const { currentStep, setStep, updateLandlord, landlordData } = useWinnowingStore();
  const content = winnowingContent[language].landlord;
  const steps = content.steps;
  const TOTAL_STEPS = 4;

  const [localLocation, setLocation] = useState('');
  const [localEmail, setEmail] = useState('');

  const handleNext = () => setStep(currentStep + 1);
  const handleBack = () => setStep(Math.max(0, currentStep - 1));

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Location
        return (
          <WizardStep title={steps.location.question} helper={steps.location.helper}>
            <div className="space-y-4">
              <Input 
                placeholder={steps.location.placeholder}
                value={localLocation}
                onChange={(e) => setLocation(e.target.value)}
                className="text-lg p-6"
              />
              <Button 
                size="lg" 
                className="w-full text-lg" 
                onClick={() => {
                  updateLandlord({ location: localLocation });
                  handleNext();
                }}
                disabled={!localLocation}
              >
                Next
              </Button>
            </div>
          </WizardStep>
        );
      case 1: // Details (Bedrooms)
        return (
          <WizardStep title={steps.details.question}>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((num) => (
                <OptionCard
                  key={num}
                  label={`${num} ${steps.details.bedrooms}`}
                  onClick={() => {
                    updateLandlord({ bedrooms: num });
                    handleNext();
                  }}
                  selected={landlordData.bedrooms === num}
                />
              ))}
            </div>
          </WizardStep>
        );
      case 2: // Status
        return (
          <WizardStep title={steps.status.question}>
            <div className="space-y-4">
              {steps.status.options.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  onClick={() => {
                    updateLandlord({ status: opt.value });
                    handleNext();
                  }}
                  selected={landlordData.status === opt.value}
                />
              ))}
            </div>
          </WizardStep>
        );
      case 3: // Success
        return (
          <WizardStep title={steps.success.title} helper={steps.success.message}>
            <div className="space-y-6 pt-4">
              <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                <span className="text-4xl font-bold text-green-500 block mb-2">✓</span>
                <span className="font-medium text-green-700 dark:text-green-400">
                  Qualifies for Pilot
                </span>
              </div>
              <div className="space-y-4">
                <Label>Email Address</Label>
                <Input 
                  type="email" 
                  placeholder="name@example.com"
                  value={localEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-lg p-6"
                />
                <Button 
                  size="lg" 
                  className="w-full text-lg"
                  onClick={() => alert('Application Submitted (Mock)')}
                  disabled={!localEmail}
                >
                  {steps.success.cta}
                </Button>
              </div>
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
