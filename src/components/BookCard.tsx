interface BookCardProps {
  title: string;
  year?: number;
  fragmentCount?: number;
  coverUrl?: string;
  index: number;
}

const BookCard = ({ title, year, fragmentCount, coverUrl, index }: BookCardProps) => {
  return (
    <article 
      className="book-card opacity-0 animate-fade-in-up cursor-pointer"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex gap-5">
        {/* Book Cover */}
        <div className="flex-shrink-0 w-32 lg:w-36">
          <div className="book-cover aspect-[2/3] bg-card overflow-hidden">
            {coverUrl ? (
              <img 
                src={coverUrl} 
                alt={`${title} cover`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-card">
                <span className="font-display text-2xl text-muted-foreground/30">M</span>
              </div>
            )}
          </div>
        </div>

        {/* Book Info */}
        <div className="flex flex-col justify-center py-2">
          <h2 className="font-display text-lg lg:text-xl font-medium text-book-title leading-tight mb-2">
            {title}
          </h2>
          <p className="text-sm uppercase tracking-wider text-book-author mb-4">
            Georges Simenon
          </p>
          {year && (
            <span className="text-xs text-muted-foreground mb-3">
              {year}
            </span>
          )}
          {fragmentCount && fragmentCount > 0 && (
            <span className="fragment-badge self-start">
              {fragmentCount} {fragmentCount === 1 ? 'fragment' : 'fragments'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default BookCard;
