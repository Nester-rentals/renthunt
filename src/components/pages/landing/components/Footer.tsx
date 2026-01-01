import { useLanguageStore } from '@/stores/languageStore';

const footerContent = {
  en: {
    copyright: '© 2026 Nester. All rights reserved.',
    tagline: 'Find an apartment, make it a Home.',
    links: {
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact'
    }
  },
  he: {
    copyright: '© 2026 Nester. כל הזכויות שמורות.',
    tagline: 'למצוא דירה, לעשות ממנה בית.',
    links: {
      privacy: 'פרטיות',
      terms: 'תנאים',
      contact: 'צור קשר'
    }
  }
};

export const Footer = () => {
  const { language } = useLanguageStore();
  const content = footerContent[language];

  return (
    <footer className="bg-neutral-950 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-serif mb-2">Nester</h3>
            <p className="text-neutral-400 text-sm">{content.tagline}</p>
          </div>
          
          <div className="flex gap-6 text-sm text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">{content.links.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{content.links.terms}</a>
            <a href="#" className="hover:text-white transition-colors">{content.links.contact}</a>
          </div>
        </div>
        
        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-500 text-xs">
          {content.copyright}
        </div>
      </div>
    </footer>
  );
};
