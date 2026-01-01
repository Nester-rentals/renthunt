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

export const RealtorWizard = () => {
  const { language } = useLanguageStore();
  const { currentStep, setStep, updateRealtor, realtorData } = useWinnowingStore();
  const content = winnowingContent[language].realtor;
  const steps = content.steps;
  const TOTAL_STEPS = 4;

  const [experience, setExperience] = useState('');
  const [email, setEmail] = useState('');

  const handleNext = () => setStep(currentStep + 1);
  const handleBack = () => setStep(Math.max(0, currentStep - 1));

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Experience
        return (
          <WizardStep title={steps.experience.question} helper={steps.experience.helper}>
            <div className="space-y-4">
              <Input 
                type="number"
                placeholder="0"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="text-lg p-6"
              />
              <Button 
                size="lg" 
                className="w-full text-lg" 
                onClick={() => {
                  updateRealtor({ experience: parseInt(experience) });
                  handleNext();
                }}
                disabled={!experience}
              >
                Next
              </Button>
            </div>
          </WizardStep>
        );
      case 1: // Volume
        return (
          <WizardStep title={steps.volume.question}>
            <div className="space-y-4">
              {steps.volume.options.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  onClick={() => {
                    updateRealtor({ deals: opt.value });
                    handleNext();
                  }}
                  selected={realtorData.deals === opt.value}
                />
              ))}
            </div>
          </WizardStep>
        );
      case 2: // Mindset
        return (
          <WizardStep title={steps.mindset.question}>
            <div className="space-y-4">
              {steps.mindset.options.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  onClick={() => {
                    updateRealtor({ mindset: opt.value });
                    handleNext();
                  }}
                  selected={realtorData.mindset === opt.value}
                />
              ))}
            </div>
          </WizardStep>
        );
      case 3: // Success
        return (
          <WizardStep title={steps.success.title} helper={steps.success.message}>
            <div className="space-y-6 pt-4">
              <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl text-center">
                <span className="text-4xl font-bold text-blue-500 block mb-2">★</span>
                <span className="font-medium text-blue-700 dark:text-blue-400">
                  Nester Founding Team Fit
                </span>
              </div>
              <div className="space-y-4">
                <Label>Email Address</Label>
                <Input 
                  type="email" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-lg p-6"
                />
                <Button 
                  size="lg" 
                  className="w-full text-lg"
                  onClick={() => alert('Application Submitted (Mock)')}
                  disabled={!email}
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
