import { useLocale } from '@/contexts/LocaleContext';
import { cn } from '@/lib/utils';

const LanguageSwitcher = () => {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 text-sm">
      <button
        onClick={() => setLocale('en')}
        className={cn(
          'px-2 py-1 rounded transition-colors duration-200',
          locale === 'en'
            ? 'text-primary font-medium'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        EN
      </button>
      <span className="text-muted-foreground">/</span>
      <button
        onClick={() => setLocale('it')}
        className={cn(
          'px-2 py-1 rounded transition-colors duration-200',
          locale === 'it'
            ? 'text-primary font-medium'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        IT
      </button>
    </div>
  );
};

export default LanguageSwitcher;
