import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface RatingContextType {
  isAdmin: boolean;
  ratings: Record<string, number>;
  unlockAdmin: (key: string) => boolean;
  lockAdmin: () => void;
  setRating: (bookId: string, rating: number) => void;
  getRating: (bookId: string, defaultRating?: number) => number;
}

const ADMIN_KEY = 'maigret2024'; // The secret key for admin access
const RATINGS_STORAGE_KEY = 'maigret-ratings';
const ADMIN_STORAGE_KEY = 'maigret-admin';

const RatingContext = createContext<RatingContextType | undefined>(undefined);

export const RatingProvider = ({ children }: { children: ReactNode }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});

  useEffect(() => {
    // Load ratings from localStorage
    const savedRatings = localStorage.getItem(RATINGS_STORAGE_KEY);
    if (savedRatings) {
      try {
        setRatings(JSON.parse(savedRatings));
      } catch (e) {
        console.error('Failed to parse ratings');
      }
    }

    // Check if admin was previously authenticated
    const adminSession = sessionStorage.getItem(ADMIN_STORAGE_KEY);
    if (adminSession === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const unlockAdmin = (key: string): boolean => {
    if (key === ADMIN_KEY) {
      setIsAdmin(true);
      sessionStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      return true;
    }
    return false;
  };

  const lockAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
  };

  const setRating = (bookId: string, rating: number) => {
    if (!isAdmin) return;
    
    const newRatings = { ...ratings, [bookId]: rating };
    setRatings(newRatings);
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(newRatings));
  };

  const getRating = (bookId: string, defaultRating?: number): number => {
    return ratings[bookId] ?? defaultRating ?? 0;
  };

  return (
    <RatingContext.Provider value={{ isAdmin, ratings, unlockAdmin, lockAdmin, setRating, getRating }}>
      {children}
    </RatingContext.Provider>
  );
};

export const useRating = () => {
  const context = useContext(RatingContext);
  if (context === undefined) {
    throw new Error('useRating must be used within a RatingProvider');
  }
  return context;
};
