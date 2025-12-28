import BookCard from "./BookCard";

interface Book {
  id: string;
  title: string;
  year?: number;
  fragmentCount?: number;
  coverUrl?: string;
}

interface BookGridProps {
  books: Book[];
}

const BookGrid = ({ books }: BookGridProps) => {
  if (books.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground font-display text-xl">
          Aucun roman trouvé
        </p>
        <p className="text-muted-foreground/60 mt-2">
          Les romans seront ajoutés prochainement
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-12">
      {books.map((book, index) => (
        <BookCard
          key={book.id}
          title={book.title}
          year={book.year}
          fragmentCount={book.fragmentCount}
          coverUrl={book.coverUrl}
          index={index}
        />
      ))}
    </div>
  );
};

export default BookGrid;
