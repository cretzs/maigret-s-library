# Maigret Library

A complete digital collection of Inspector Maigret novels and short stories by Georges Simenon.

## About

This project showcases the complete works of Georges Simenon's legendary detective, Inspector Maigret. The collection includes 75 novels and 13 short stories published between 1931 and 1972.

## Features

- **Complete Collection**: Browse all 88 Maigret works (75 novels + 13 short stories)
- **Bilingual Support**: English and Italian translations
- **Book Details**: Synopses, publication dates, and ratings
- **Book Covers**: High-quality cover images for each book
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Fully optimized for search engines and AI

## Technologies

- **Vite** - Build tool and dev server
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Navigation
- **lazysizes** - Image lazy loading

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd maigret-s-library

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Building for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run download-covers` - Download book covers from APIs

## Project Structure

```
maigret-s-library/
├── public/
│   ├── covers/          # Book cover images
│   ├── favicon.svg      # Site favicon
│   └── robots.txt       # SEO robots file
├── src/
│   ├── components/      # React components
│   ├── contexts/        # React contexts
│   ├── data/            # Book data
│   ├── pages/           # Page components
│   └── lib/             # Utility functions
└── scripts/             # Utility scripts
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is for educational and personal use. All book content is the property of Georges Simenon's estate.

## Acknowledgments

- Georges Simenon for creating the Maigret series
- Open Library and Google Books APIs for cover images
