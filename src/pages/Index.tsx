import { useState, useMemo } from "react";
import Sidebar from "@/components/Sidebar";
import FilterTabs from "@/components/FilterTabs";
import BookGrid from "@/components/BookGrid";
import { placeholderBooks } from "@/data/placeholderBooks";

const Index = () => {
  const [activeSection, setActiveSection] = useState("books");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredBooks = useMemo(() => {
    let books = placeholderBooks;

    if (activeSection === "favorites") {
      books = books.filter(book => book.isFavorite);
    }

    if (activeFilter === "favorites") {
      books = books.filter(book => book.isFavorite);
    } else if (activeFilter !== "all") {
      books = books.filter(book => book.decade === activeFilter);
    }

    return books;
  }, [activeSection, activeFilter]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />

      {/* Main Content */}
      <main className="ml-16 lg:ml-20 min-h-screen">
        <div className="px-8 lg:px-16 py-10">
          {/* Header */}
          <header className="mb-12 opacity-0 animate-fade-in" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Commissaire Maigret
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              La collection complète des enquêtes du célèbre commissaire parisien, 
              créé par <span className="text-primary">Georges Simenon</span>.
            </p>
          </header>

          {/* Filter Tabs */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <FilterTabs 
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>

          {/* Book Grid */}
          <BookGrid books={filteredBooks} />

          {/* Footer info */}
          <footer className="mt-20 pt-10 border-t border-border">
            <p className="text-muted-foreground text-sm">
              Cette collection sera mise à jour avec la liste complète des romans Maigret.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
