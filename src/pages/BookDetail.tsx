import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { maigretBooks, maigretShortStories } from '@/data/maigretBooks';
import { useLocale } from '@/contexts/LocaleContext';
import StarRating from '@/components/StarRating';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import AdminKeyDialog from '@/components/AdminKeyDialog';

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { locale, t } = useLocale();

  // Find the book in both lists
  const book = [...maigretBooks, ...maigretShortStories].find(b => b.id === id);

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
            <AdminKeyDialog />
            <LanguageSwitcher />
          </div>
        </div>

        {/* Book Content */}
        <article className="opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            {/* Book Cover */}
            <div className="flex-shrink-0 w-48 md:w-56 mx-auto md:mx-0">
              <div className="book-cover aspect-[2/3] bg-gradient-to-br from-secondary via-card to-secondary/80 overflow-hidden flex items-center justify-center">
                <span className="font-display text-6xl text-primary/40">
                  M
                </span>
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
                {book.publisher && (
                  <>
                    <span className="text-border">•</span>
                    <span>{book.publisher}</span>
                  </>
                )}
              </div>

              {/* Rating */}
              <div className="mb-8">
                <p className="text-sm text-muted-foreground mb-2">{t('rating.title')}</p>
                <StarRating bookId={book.id} size="lg" />
              </div>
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
