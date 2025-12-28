import { Heart } from 'lucide-react';
import { useLocale } from '@/contexts/LocaleContext';

interface TipButtonProps {
  paypalUsername?: string;
}

const TipButton = ({ paypalUsername = 'yourusername' }: TipButtonProps) => {
  const { t } = useLocale();

  return (
    <div className="flex flex-col items-center gap-3 py-6">
      <p className="text-muted-foreground text-sm">{t('footer.tipJar')}</p>
      <a
        href={`https://paypal.me/${paypalUsername}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-full transition-all duration-300 hover:scale-105 group"
      >
        <Heart className="w-5 h-5 group-hover:fill-primary transition-all duration-300" />
        <span className="font-medium">{t('footer.tipButton')}</span>
      </a>
    </div>
  );
};

export default TipButton;
