import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Locale = 'en' | 'it';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Header
    'site.title': 'Maigret',
    'site.subtitle': 'The Complete Collection',
    'site.description': 'All novels and short stories featuring Georges Simenon\'s legendary detective',
    'header.description': 'The complete collection of novels featuring the legendary Parisian detective, created by Georges Simenon. 75 novels and 13 short stories published between 1931 and 1972.',
    
    // Filters
    'filter.all': 'All',
    'filter.stories': 'Short Stories',
    'filter.novels': 'novels',
    'filter.shortStories': 'short stories',
    
    // Book detail
    'book.synopsis': 'Synopsis',
    'book.publishedIn': 'Published in',
    'book.by': 'by',
    'book.backToCollection': 'Back to Collection',
    'book.originalTitle': 'Original French title',
    'book.noSynopsis': 'Synopsis not available.',
    
    // Rating
    'rating.title': 'My Rating',
    'rating.admin': 'Admin Mode',
    'rating.enterKey': 'Enter admin key to rate books',
    'rating.unlock': 'Unlock',
    'rating.invalidKey': 'Invalid key',
    'book.read': 'Read',
    'book.reading': 'Reading',
    'book.novel': 'Novel',
    'book.shortStory': 'Short story',
    'public.score': 'Public score',
    'public.ratings': 'ratings on Goodreads',
    'public.review': 'Read a review on A Crime is Afoot',
    
    // Footer
    'footer.description': 'Maigret is a fictional French detective created by writer Georges Simenon.',
    'footer.copyright': 'A collection of Maigret novels',
    'footer.tipJar': 'Support this project',
    'footer.tipButton': 'Buy me a coffee',
  },
  it: {
    // Header
    'site.title': 'Maigret',
    'site.subtitle': 'La Collezione Completa',
    'site.description': 'Tutti i romanzi e i racconti con il leggendario detective di Georges Simenon',
    'header.description': 'La collezione completa di romanzi con il leggendario detective parigino, creato da Georges Simenon. 75 romanzi e 13 racconti pubblicati tra il 1931 e il 1972.',
    
    // Filters
    'filter.all': 'Tutti',
    'filter.stories': 'Racconti',
    'filter.novels': 'romanzi',
    'filter.shortStories': 'racconti',
    
    // Book detail
    'book.synopsis': 'Trama',
    'book.publishedIn': 'Pubblicato nel',
    'book.by': 'di',
    'book.backToCollection': 'Torna alla Collezione',
    'book.originalTitle': 'Titolo originale francese',
    'book.noSynopsis': 'Trama non disponibile.',
    
    // Rating
    'rating.title': 'La mia valutazione',
    'rating.admin': 'Modalità Admin',
    'rating.enterKey': 'Inserisci la chiave admin per valutare i libri',
    'rating.unlock': 'Sblocca',
    'rating.invalidKey': 'Chiave non valida',
    'book.read': 'Letto',
    'book.reading': 'In lettura',
    'book.novel': 'Romanzo',
    'book.shortStory': 'Racconto',
    'public.score': 'Voto del pubblico',
    'public.ratings': 'voti su Goodreads',
    'public.review': 'Leggi una recensione su A Crime is Afoot (in inglese)',
    
    // Footer
    'footer.description': 'Maigret è un detective immaginario francese creato dallo scrittore Georges Simenon.',
    'footer.copyright': 'Una collezione di romanzi di Maigret',
    'footer.tipJar': 'Supporta questo progetto',
    'footer.tipButton': 'Offrimi un caffè',
  }
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('en');
  const [isDetected, setIsDetected] = useState(false);

  useEffect(() => {
    // Check if locale was previously set
    const savedLocale = localStorage.getItem('maigret-locale') as Locale | null;
    if (savedLocale) {
      setLocale(savedLocale);
      setIsDetected(true);
      return;
    }

    // Detect locale based on IP using a free API
    const detectLocale = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const countryCode = data.country_code?.toLowerCase();
        
        if (countryCode === 'it') {
          setLocale('it');
          localStorage.setItem('maigret-locale', 'it');
        } else {
          setLocale('en');
          localStorage.setItem('maigret-locale', 'en');
        }
      } catch (error) {
        // Default to English on error
        setLocale('en');
        localStorage.setItem('maigret-locale', 'en');
      }
      setIsDetected(true);
    };

    detectLocale();
  }, []);

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem('maigret-locale', newLocale);
  };

  const t = (key: string): string => {
    return translations[locale][key] || key;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale: handleSetLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
