import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from './ui/button';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'de' ? 'en' : 'de');
  };

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      size="lg"
      className="border-primary text-primary active:bg-primary active:text-black transition-all duration-200 neon-glow touch-target flex items-center gap-2"
    >
      <Globe className="w-5 h-5" />
      <span className="tablet-optimized uppercase">{language === 'de' ? 'DE' : 'EN'}</span>
    </Button>
  );
}
