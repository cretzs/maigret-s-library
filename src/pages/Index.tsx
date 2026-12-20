import { useState, useMemo } from "react";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import BookGrid from "@/components/BookGrid";
import TipButton from "@/components/TipButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { maigretBooks } from "@/data/maigretBooks";
import { useLocale } from "@/contexts/LocaleContext";

const Index = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const { t } = useLocale();

  const filteredBooks = useMemo(() => {
    if (activeFilter === "stories") {
      return maigretBooks.filter(book => book.type === "short");
    }

    let books = maigretBooks.filter(book => book.type !== "short");

    if (activeFilter === "1930s") {
      books = books.filter(book => book.year >= 1930 && book.year < 1940);
    } else if (activeFilter === "1940s") {
      books = books.filter(book => book.year >= 1940 && book.year < 1950);
    } else if (activeFilter === "1950s") {
      books = books.filter(book => book.year >= 1950 && book.year < 1960);
    } else if (activeFilter === "1960s") {
      books = books.filter(book => book.year >= 1960 && book.year < 1970);
    } else if (activeFilter === "1970s") {
      books = books.filter(book => book.year >= 1970 && book.year < 1980);
    }

    return books;
  }, [activeFilter]);

  const bookCount = activeFilter === "stories" 
    ? maigretBooks.filter(book => book.type === "short").length 
    : activeFilter === "all" 
      ? maigretBooks.filter(book => book.type !== "short").length 
      : filteredBooks.length;

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
          {/* Top Controls */}
          <div className="flex justify-end gap-4 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}>
            <LanguageSwitcher />
          </div>

          <Header />

          <div className="opacity-0 animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <FilterTabs 
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          <p className="text-muted-foreground text-sm mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '250ms', animationFillMode: 'forwards' }}>
            {bookCount} {activeFilter === "stories" ? t('filter.shortStories') : t('filter.novels')}
          </p>

          <BookGrid books={filteredBooks} />

          <footer className="mt-20 pt-10 border-t border-border">
            <TipButton paypalUrl="https://paypal.me/FilippoCretella" />
            <p className="text-muted-foreground text-sm text-center mt-8">
              {t('footer.description')}
            </p>
            <p className="text-muted-foreground/60 text-xs mt-2 text-center">
              © {new Date().getFullYear()} — {t('footer.copyright')}
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
