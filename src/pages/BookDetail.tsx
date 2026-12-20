import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { maigretBooks } from '@/data/maigretBooks';
import { useLocale } from '@/contexts/LocaleContext';
import StarRating from '@/components/StarRating';
import { publicReviews } from '@/data/publicReviews';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const SITE_URL = 'https://maigret-s-library.vercel.app';

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { locale, t } = useLocale();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Find the book in both lists
  const book = maigretBooks.find(b => b.id === id);
  const publicReview = id ? publicReviews[id] : undefined;

  // Update document title and meta tags for SEO
  useEffect(() => {
    if (book) {
      const title = locale === 'it' && book.titleIt ? book.titleIt : book.titleEn;
      const synopsis = locale === 'it' && book.synopsisIt ? book.synopsisIt : book.synopsisEn;
      
      // Update page title
      document.title = `${title} by Georges Simenon | Maigret Library`;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', 
          synopsis ? `${synopsis.substring(0, 155)}...` : 
          `${title} by Georges Simenon. Published in ${book.year}. Part of the Maigret detective series.`
        );
      }
      
      // Update Open Graph tags
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', `${title} by Georges Simenon`);
      
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', 
          synopsis ? synopsis.substring(0, 200) : `${title} by Georges Simenon (${book.year})`
        );
      }
      
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', `${SITE_URL}/book/${id}`);
      
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute('content', `${SITE_URL}/covers/${id}.jpg`);
      
      // Add structured data for the book
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Book",
        "name": title,
        "alternateName": book.titleFr,
        "author": {
          "@type": "Person",
          "name": "Georges Simenon",
          "url": "https://en.wikipedia.org/wiki/Georges_Simenon"
        },
        "datePublished": book.year.toString(),
        "publisher": {
          "@type": "Organization",
          "name": "Various Publishers"
        },
        "description": synopsis || `${title} by Georges Simenon`,
        "image": `${SITE_URL}/covers/${id}.jpg`,
        "inLanguage": ["fr", "en", "it"],
        "isPartOf": {
          "@type": "BookSeries",
          "name": "Maigret"
        },
        "url": `${SITE_URL}/book/${id}`
      };
      
      // Remove existing structured data script if any
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) existingScript.remove();
      
      // Add new structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
      
      // Cleanup on unmount
      return () => {
        document.title = 'Maigret - Complete Novel Collection by Georges Simenon';
        if (existingScript) document.head.removeChild(script);
      };
    }
  }, [book, locale, id]);

  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl text-foreground mb-4">Book not found</h1>
          <Link to="/" className="text-primary hover:underline">
            {t('book.backToCollection')}
          </Link>
        </div>
      </div>
    );
  }

  const title = locale === 'it' && book.titleIt ? book.titleIt : book.titleEn;
  const synopsis = locale === 'it' && book.synopsisIt ? book.synopsisIt : book.synopsisEn;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-4xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        {/* Header Controls */}
        <div className="flex items-center justify-between mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('book.backToCollection')}</span>
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Book Content */}
        <article className="opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            {/* Book Cover */}
            <div className="flex-shrink-0 w-48 md:w-56 mx-auto md:mx-0">
              <div className="book-cover aspect-[2/3] bg-gradient-to-br from-secondary via-card to-secondary/80 overflow-hidden flex items-center justify-center relative">
                {!imageError ? (
                  <>
                    {imageLoading && (
                      <span className="font-display text-6xl text-primary/40 absolute">
                        M
                      </span>
                    )}
                    <img 
                      src={`/covers/${book.id}.jpg`}
                      alt={`${title} by Georges Simenon - Book cover`}
                      title={`${title} (${book.year})`}
                      className={`w-full h-full object-cover ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                      onLoad={() => setImageLoading(false)}
                      onError={() => {
                        setImageError(true);
                        setImageLoading(false);
                      }}
                    />
                  </>
                ) : (
                  <span className="font-display text-6xl text-primary/40">
                    M
                  </span>
                )}
              </div>
            </div>

            {/* Book Info */}
            <div className="flex-1">
              <h1 className="font-display text-3xl lg:text-4xl font-medium text-book-title leading-tight mb-3">
                {title}
              </h1>
              
              <p className="text-lg italic text-muted-foreground mb-2">
                {book.titleFr}
              </p>
              
              {locale === 'en' && book.titleIt && (
                <p className="text-sm text-muted-foreground/70 mb-4">
                  Italian: {book.titleIt}
                </p>
              )}
              
              <p className="text-lg uppercase tracking-wider text-book-author mb-4">
                Georges Simenon
              </p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span>{t('book.publishedIn')} {book.year}</span>
                <span className="rounded-full border border-border px-2 py-0.5 text-xs uppercase tracking-wider">
                  {book.type === 'short' ? t('book.shortStory') : t('book.novel')}
                </span>
                {book.read && (
                  <span className="rounded-full border border-primary/40 px-2 py-0.5 text-xs uppercase tracking-wider text-primary">
                    {t('book.read')}
                  </span>
                )}
                {book.reading && (
                  <span className="rounded-full border border-primary bg-primary px-2 py-0.5 text-xs uppercase tracking-wider text-primary-foreground">
                    {t('book.reading')}
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="mb-8">
                <p className="text-sm text-muted-foreground mb-2">{t('rating.title')}</p>
                <StarRating bookId={book.id} size="lg" defaultRating={book.rating} />
              </div>

              {/* Public score and review */}
              {publicReview?.score && (
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-1">{t('public.score')}</p>
                  <p className="text-foreground">
                    <span className="text-2xl text-primary">{publicReview.score.toFixed(2)}</span> / 5
                  </p>
                  <a href={publicReview.scoreUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground underline hover:text-foreground">
                    {publicReview.ratings?.toLocaleString(locale)} {t('public.ratings')}
                  </a>
                </div>
              )}
              {publicReview?.reviewUrl && (
                <a href={publicReview.reviewUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline hover:text-primary/80">
                  {t('public.review')}
                </a>
              )}
            </div>
          </div>

          {/* Synopsis */}
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="font-display text-xl text-foreground mb-4">{t('book.synopsis')}</h2>
            {synopsis ? (
              <p className="text-foreground/80 leading-relaxed text-lg">
                {synopsis}
              </p>
            ) : (
              <p className="text-muted-foreground italic">{t('book.noSynopsis')}</p>
            )}
          </div>
        </article>
      </main>
    </div>
  );
};

export default BookDetail;
