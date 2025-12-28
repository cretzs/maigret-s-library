import { useState, useMemo } from "react";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import BookGrid from "@/components/BookGrid";
import { maigretBooks, maigretShortStories } from "@/data/maigretBooks";

const Index = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredBooks = useMemo(() => {
    if (activeFilter === "stories") {
      return maigretShortStories;
    }

    let books = maigretBooks;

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
    ? maigretShortStories.length 
    : activeFilter === "all" 
      ? maigretBooks.length 
      : filteredBooks.length;

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <Header />

          {/* Filter Tabs */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <FilterTabs 
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          {/* Book Count */}
          <p className="text-muted-foreground text-sm mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '250ms', animationFillMode: 'forwards' }}>
            {bookCount} {activeFilter === "stories" ? "short stories" : "novels"}
          </p>

          {/* Book Grid */}
          <BookGrid books={filteredBooks} />

          {/* Footer */}
          <footer className="mt-20 pt-10 border-t border-border">
            <p className="text-muted-foreground text-sm">
              Inspector Maigret is a fictional French detective created by writer Georges Simenon.
            </p>
            <p className="text-muted-foreground/60 text-xs mt-2">
              © {new Date().getFullYear()} — A collection of Maigret novels
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
