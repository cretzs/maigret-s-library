import { useLocale } from '@/contexts/LocaleContext';

const Header = () => {
  const { t } = useLocale();
  const description = t('header.description');
  
  // Split description to highlight Georges Simenon
  const parts = description.split('Georges Simenon');
  
  return (
    <header className="mb-12 opacity-0 animate-fade-in" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-display text-primary text-2xl tracking-wide">maigret</span>
      </div>
      <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
        {parts[0]}
        <a 
          href="https://en.wikipedia.org/wiki/Georges_Simenon" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Georges Simenon
        </a>
        {parts[1]}
      </p>
    </header>
  );
};

export default Header;
