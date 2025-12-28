# Book Cover Download Script

This script downloads book covers from multiple sources and saves them locally in `public/covers/`.

## Features

- **Multiple Sources**: Tries Google Books API, Open Library API, and Unsplash for fallback images
- **Smart Fallback**: If no book cover is found, generates a placeholder image based on the book's synopsis keywords
- **Respectful**: Includes delays between requests to be respectful to APIs
- **Resumable**: Skips already downloaded covers

## Usage

```bash
npm run download-covers
```

## How It Works

1. **Google Books API**: Searches for the book by title and author, retrieves cover image URL
2. **Open Library API**: Falls back to Open Library if Google Books doesn't have the cover
3. **Unsplash Placeholder**: If no cover is found, generates an image based on synopsis keywords (e.g., "detective", "mystery", "paris")

## Output

- Covers are saved as `{id}.jpg` in `public/covers/`
- A `mapping.json` file is generated with all successful downloads
- Progress is shown in the console

## Manual Covers

You can manually add covers by:
1. Finding a book cover image online
2. Saving it as `{id}.jpg` in `public/covers/`
3. The script will skip it on the next run

## Notes

- The script requires internet connection
- It may take several minutes to download all covers (70+ books with delays)
- Some books might not have covers available - they'll use synopsis-based placeholders

