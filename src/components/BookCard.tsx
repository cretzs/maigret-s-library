import React from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '@/contexts/LocaleContext';
import StarRating from './StarRating';

interface BookCardProps {
  id: string;
  titleEn: string;
  titleFr: string;
  titleIt?: string;
  year: number;
  index: number;
  coverImage?: string;
  rating?: number;
  read?: boolean;
}

const BookCard = ({ id, titleEn, titleFr, titleIt, year, index, coverImage, rating, read }: BookCardProps) => {
  const { locale, t } = useLocale();
  const displayTitle = locale === 'it' && titleIt ? titleIt : titleEn;
  const coverPath = coverImage || `/covers/${id}.jpg`;
  const [imageError, setImageError] = React.useState(false);
  const [imageLoading, setImageLoading] = React.useState(true);

  return (
    <Link to={`/book/${id}`} aria-label={`View details for ${displayTitle} by Georges Simenon`}>
      <article 
        className="book-card group cursor-pointer opacity-0 animate-fade-in-up"
        style={{ animationDelay: `${Math.min(index * 30, 500)}ms`, animationFillMode: 'forwards' }}
        itemScope
        itemType="https://schema.org/Book"
      >
        <div className="flex gap-5">
          <div className="flex-shrink-0 w-28 lg:w-32">
            <div className="book-cover aspect-[2/3] bg-gradient-to-br from-secondary via-card to-secondary/80 overflow-hidden flex items-center justify-center relative">
              {!imageError ? (
                <>
                  {imageLoading && (
                    <span className="font-display text-3xl text-primary/40 group-hover:text-primary/60 transition-colors duration-300 absolute">
                      M
                    </span>
                  )}
                  <img 
                    data-src={coverPath}
                    alt={`${displayTitle} by Georges Simenon - Book cover`}
                    title={`${displayTitle} (${year})`}
                    className={`lazyload w-full h-full object-cover ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                    loading="lazy"
                    onLoad={() => setImageLoading(false)}
                    onError={() => {
                      setImageError(true);
                      setImageLoading(false);
                    }}
                  />
                </>
              ) : (
                <span className="font-display text-3xl text-primary/40 group-hover:text-primary/60 transition-colors duration-300">
                  M
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <h2 className="font-display text-lg lg:text-xl font-medium text-book-title leading-tight mb-1 group-hover:text-primary transition-colors duration-300" itemProp="name">
              {displayTitle}
            </h2>
            <p className="text-sm italic text-muted-foreground mb-2" itemProp="alternateName">
              {titleFr}
            </p>
            <p className="text-sm uppercase tracking-wider text-book-author mb-2" itemProp="author" itemScope itemType="https://schema.org/Person">
              <span itemProp="name">Georges Simenon</span>
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span itemProp="datePublished">{year}</span>
              {read && (
                <span className="rounded-full border border-primary/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary">
                  {t('book.read')}
                </span>
              )}
            </div>
            <StarRating bookId={id} size="sm" showEmpty={false} defaultRating={rating} />
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BookCard;
