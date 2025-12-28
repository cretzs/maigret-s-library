import { Star } from 'lucide-react';
import { useRating } from '@/contexts/RatingContext';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  bookId: string;
  size?: 'sm' | 'md' | 'lg';
  showEmpty?: boolean;
  defaultRating?: number;
}

const StarRating = ({ bookId, size = 'md', showEmpty = true, defaultRating }: StarRatingProps) => {
  const { isAdmin, getRating, setRating } = useRating();
  const rating = getRating(bookId, defaultRating);

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const handleClick = (star: number) => {
    if (!isAdmin) return;
    // If clicking the same star, toggle it off
    if (rating === star) {
      setRating(bookId, 0);
    } else {
      setRating(bookId, star);
    }
  };

  if (rating === 0 && !showEmpty && !isAdmin) {
    return null;
  }

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleClick(star)}
          disabled={!isAdmin}
          className={cn(
            'transition-all duration-200',
            isAdmin ? 'cursor-pointer hover:scale-110' : 'cursor-default'
          )}
          aria-label={`Rate ${star} stars`}
        >
          <Star
            className={cn(
              sizeClasses[size],
              'transition-colors duration-200',
              star <= rating
                ? 'fill-primary text-primary'
                : 'fill-transparent text-muted-foreground/40'
            )}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
