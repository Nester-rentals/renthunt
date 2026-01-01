import { useLanguageStore } from '@/stores/languageStore';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <Button 
      variant="secondary" 
      size="sm" 
      onClick={toggleLanguage}
      className="rounded-full bg-neutral-100 hover:bg-neutral-200 text-black font-medium gap-2"
    >
      <Languages className="w-4 h-4" />
      {language === 'en' ? 'עברית' : 'English'}
    </Button>
  );
};
