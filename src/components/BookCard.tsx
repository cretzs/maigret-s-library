import { Link } from 'react-router-dom';
import { useLocale } from '@/contexts/LocaleContext';
import StarRating from './StarRating';

interface BookCardProps {
  id: string;
  titleEn: string;
  titleFr: string;
  titleIt?: string;
  year: number;
  publisher?: string;
  index: number;
}

const BookCard = ({ id, titleEn, titleFr, titleIt, year, publisher, index }: BookCardProps) => {
  const { locale } = useLocale();
  const displayTitle = locale === 'it' && titleIt ? titleIt : titleEn;

  return (
    <Link to={`/book/${id}`}>
      <article 
        className="book-card group cursor-pointer opacity-0 animate-fade-in-up"
        style={{ animationDelay: `${Math.min(index * 30, 500)}ms`, animationFillMode: 'forwards' }}
      >
        <div className="flex gap-5">
          <div className="flex-shrink-0 w-28 lg:w-32">
            <div className="book-cover aspect-[2/3] bg-gradient-to-br from-secondary via-card to-secondary/80 overflow-hidden flex items-center justify-center">
              <span className="font-display text-3xl text-primary/40 group-hover:text-primary/60 transition-colors duration-300">
                M
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <h2 className="font-display text-lg lg:text-xl font-medium text-book-title leading-tight mb-1 group-hover:text-primary transition-colors duration-300">
              {displayTitle}
            </h2>
            <p className="text-sm italic text-muted-foreground mb-2">
              {titleFr}
            </p>
            <p className="text-sm uppercase tracking-wider text-book-author mb-2">
              Georges Simenon
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span>{year}</span>
              {publisher && (
                <>
                  <span className="text-border">•</span>
                  <span>{publisher}</span>
                </>
              )}
            </div>
            <StarRating bookId={id} size="sm" showEmpty={false} />
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BookCard;
