import BookCard from "./BookCard";
import type { MaigretBook } from "@/data/maigretBooks";

interface BookGridProps {
  books: MaigretBook[];
}

const BookGrid = ({ books }: BookGridProps) => {
  if (books.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground font-display text-xl">
          No books found
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
      {books.map((book, index) => (
        <BookCard
          key={book.id}
          id={book.id}
          titleEn={book.titleEn}
          titleFr={book.titleFr}
          titleIt={book.titleIt}
          year={book.year}
          index={index}
          rating={book.rating}
          read={book.read}
          reading={book.reading}
          type={book.type}
        />
      ))}
    </div>
  );
};

export default BookGrid;
