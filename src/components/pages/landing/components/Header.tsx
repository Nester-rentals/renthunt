import { LanguageToggle } from './LanguageToggle';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm h-20 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-neutral-200 rounded-lg flex items-center justify-center text-neutral-400 text-xs font-medium">
          LOGO
        </div>
        <span className="text-2xl font-bold font-serif tracking-tight text-neutral-900">
          Nester
        </span>
      </div>
      <LanguageToggle />
    </header>
  );
};
