// Placeholder data - will be replaced with actual Maigret novels list
export interface MaigretBook {
  id: string;
  title: string;
  year?: number;
  fragmentCount?: number;
  coverUrl?: string;
  decade?: string;
  isFavorite?: boolean;
}

export const placeholderBooks: MaigretBook[] = [
  {
    id: "1",
    title: "Pietr-le-Letton",
    year: 1931,
    fragmentCount: 8,
    decade: "1930s",
  },
  {
    id: "2",
    title: "Le Charretier de la Providence",
    year: 1931,
    fragmentCount: 5,
    decade: "1930s",
  },
  {
    id: "3",
    title: "Monsieur Gallet, décédé",
    year: 1931,
    fragmentCount: 3,
    decade: "1930s",
  },
  {
    id: "4",
    title: "Le Pendu de Saint-Pholien",
    year: 1931,
    fragmentCount: 12,
    decade: "1930s",
  },
  {
    id: "5",
    title: "La Tête d'un homme",
    year: 1931,
    fragmentCount: 7,
    decade: "1930s",
  },
  {
    id: "6",
    title: "Le Chien jaune",
    year: 1931,
    fragmentCount: 15,
    decade: "1930s",
    isFavorite: true,
  },
  {
    id: "7",
    title: "La Nuit du carrefour",
    year: 1931,
    decade: "1930s",
  },
  {
    id: "8",
    title: "Un crime en Hollande",
    year: 1931,
    fragmentCount: 4,
    decade: "1930s",
  },
  {
    id: "9",
    title: "Au rendez-vous des Terre-Neuvas",
    year: 1931,
    fragmentCount: 6,
    decade: "1930s",
  },
  {
    id: "10",
    title: "La Danseuse du Gai-Moulin",
    year: 1931,
    decade: "1930s",
  },
  {
    id: "11",
    title: "La Guinguette à deux sous",
    year: 1932,
    fragmentCount: 9,
    decade: "1930s",
  },
  {
    id: "12",
    title: "L'Ombre chinoise",
    year: 1932,
    fragmentCount: 11,
    decade: "1930s",
    isFavorite: true,
  },
];
