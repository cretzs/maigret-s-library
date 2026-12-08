import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COVERS_DIR = path.join(__dirname, '../public/covers');
const DELAY_MS = 1500; // Delay between requests to be respectful to APIs

// Ensure covers directory exists
if (!fs.existsSync(COVERS_DIR)) {
  fs.mkdirSync(COVERS_DIR, { recursive: true });
}

// Function to make HTTP/HTTPS requests
function fetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const requestOptions = {
      rejectUnauthorized: false,
      ...options
    };
    protocol.get(url, requestOptions, (response) => {
      let data = '';
      response.on('data', (chunk) => { data += chunk; });
      response.on('end', () => {
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve({ status: response.statusCode, data, headers: response.headers });
        } else if (response.statusCode === 301 || response.statusCode === 302) {
          // Follow redirects
          fetch(response.headers.location, options).then(resolve).catch(reject);
        } else {
          reject(new Error(`HTTP ${response.statusCode}`));
        }
      });
    }).on('error', reject);
  });
}

// Function to download an image
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const requestOptions = {
      rejectUnauthorized: false,
    };
    protocol.get(url, requestOptions, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filepath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });
        fileStream.on('error', reject);
      } else if (response.statusCode === 302 || response.statusCode === 301) {
        downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      } else {
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', reject);
  });
}

// Try Google Books API only
async function searchGoogleBooks(title, author = 'Georges Simenon') {
  try {
    // Try with author first
    let query = encodeURIComponent(`${title} ${author}`);
    let url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=5`;
    let response = await fetch(url);
    let result = JSON.parse(response.data);
    
    if (result.items && result.items.length > 0) {
      // Find the best match
      for (const item of result.items) {
        const bookTitle = item.volumeInfo?.title?.toLowerCase() || '';
        const bookAuthors = (item.volumeInfo?.authors || []).join(' ').toLowerCase();
        
        // Check if it's a Maigret book by Simenon
        if (bookAuthors.includes('simenon') || bookTitle.includes('maigret')) {
          const imageLinks = item.volumeInfo?.imageLinks;
          if (imageLinks) {
            // Try large image first, then medium, then small
            const coverUrl = imageLinks.large || imageLinks.medium || imageLinks.small || imageLinks.thumbnail;
            if (coverUrl) {
              // Replace http with https and fix image size
              return coverUrl.replace('http://', 'https://').replace('&edge=curl', '').replace('zoom=1', 'zoom=0');
            }
          }
        }
      }
      
      // If no exact match, try the first result anyway
      const firstItem = result.items[0];
      const imageLinks = firstItem.volumeInfo?.imageLinks;
      if (imageLinks) {
        const coverUrl = imageLinks.large || imageLinks.medium || imageLinks.small || imageLinks.thumbnail;
        if (coverUrl) {
          return coverUrl.replace('http://', 'https://').replace('&edge=curl', '').replace('zoom=1', 'zoom=0');
        }
      }
    }
    
    // Try without author as fallback
    query = encodeURIComponent(title);
    url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=3`;
    response = await fetch(url);
    result = JSON.parse(response.data);
    
    if (result.items && result.items.length > 0) {
      for (const item of result.items) {
        const bookAuthors = (item.volumeInfo?.authors || []).join(' ').toLowerCase();
        if (bookAuthors.includes('simenon')) {
          const imageLinks = item.volumeInfo?.imageLinks;
          if (imageLinks) {
            const coverUrl = imageLinks.large || imageLinks.medium || imageLinks.small || imageLinks.thumbnail;
            if (coverUrl) {
              return coverUrl.replace('http://', 'https://').replace('&edge=curl', '').replace('zoom=1', 'zoom=0');
            }
          }
        }
      }
    }
  } catch (error) {
    console.error(`  Error searching Google Books: ${error.message}`);
  }
  return null;
}

// Main function to get cover from Google Books only
async function getBookCover(book) {
  // Try English title first
  const coverUrl1 = await searchGoogleBooks(book.titleEn, 'Georges Simenon');
  if (coverUrl1) {
    return coverUrl1;
  }
  
  // Try French title
  await new Promise(resolve => setTimeout(resolve, DELAY_MS / 2));
  const coverUrl2 = await searchGoogleBooks(book.titleFr, 'Georges Simenon');
  if (coverUrl2) {
    return coverUrl2;
  }
  
  // Try Italian title if available
  if (book.titleIt) {
    await new Promise(resolve => setTimeout(resolve, DELAY_MS / 2));
    const coverUrl3 = await searchGoogleBooks(book.titleIt, 'Georges Simenon');
    if (coverUrl3) {
      return coverUrl3;
    }
  }
  
  return null;
}

// Read books from the TypeScript file
function loadBooksFromTS() {
  const booksFile = path.join(__dirname, '../src/data/maigretBooks.ts');
  const content = fs.readFileSync(booksFile, 'utf-8');
  
  const books = [];
  const lines = content.split('\n');
  let currentBook = null;
  let inBook = false;
  let synopsisBuffer = '';
  let inSynopsis = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // One-line book object, e.g. { id: "s1", titleEn: "...", titleFr: "...", year: 1937 },
    if (line.startsWith('{') && line.endsWith('}') || line.startsWith('{') && line.endsWith('},')) {
      const id = line.match(/id:\s*"([^"]+)"/)?.[1];
      const titleEn = line.match(/titleEn:\s*"([^"]+)"/)?.[1];
      const titleFr = line.match(/titleFr:\s*"([^"]+)"/)?.[1];
      const titleIt = line.match(/titleIt:\s*"([^"]+)"/)?.[1];
      if (id && titleEn && titleFr) books.push({ id, titleEn, titleFr, titleIt });
      continue;
    }

    // Start of a book object
    if (line.startsWith('{') && !inBook) {
      currentBook = {};
      inBook = true;
      synopsisBuffer = '';
      inSynopsis = false;
      continue;
    }
    
    if (inBook && currentBook) {
      // Extract id
      const idMatch = line.match(/id:\s*"([^"]+)"/);
      if (idMatch) currentBook.id = idMatch[1];
      
      // Extract titleEn
      const titleEnMatch = line.match(/titleEn:\s*"([^"]+)"/);
      if (titleEnMatch) currentBook.titleEn = titleEnMatch[1];
      
      // Extract titleFr
      const titleFrMatch = line.match(/titleFr:\s*"([^"]+)"/);
      if (titleFrMatch) currentBook.titleFr = titleFrMatch[1];
      
      // Extract titleIt
      const titleItMatch = line.match(/titleIt:\s*"([^"]+)"/);
      if (titleItMatch) currentBook.titleIt = titleItMatch[1];
      
      // Extract synopsisEn (handles multi-line strings)
      if (line.includes('synopsisEn:')) {
        const synopsisMatch = line.match(/synopsisEn:\s*"([^"]*)/);
        if (synopsisMatch) {
          synopsisBuffer = synopsisMatch[1];
          inSynopsis = true;
          // Check if synopsis ends on same line
          if (line.endsWith('",') || line.endsWith('"')) {
            currentBook.synopsisEn = synopsisBuffer.replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim();
            synopsisBuffer = '';
            inSynopsis = false;
          }
        }
      } else if (inSynopsis) {
        // Continue reading synopsis
        if (line.includes('",') || line.includes('synopsisIt:') || line.includes('rating:') || line.includes('},')) {
          synopsisBuffer += ' ' + line.replace(/synopsisIt:|rating:|},?$|",?$|"/g, '').trim();
          currentBook.synopsisEn = synopsisBuffer.replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim();
          synopsisBuffer = '';
          inSynopsis = false;
        } else {
          synopsisBuffer += ' ' + line.replace(/"/g, '').trim();
        }
      }
      
      // End of book object
      if (line.includes('},') || (line === '}' && i < lines.length - 1)) {
        if (currentBook.id && currentBook.titleEn && currentBook.titleFr) {
          books.push({ ...currentBook });
        }
        currentBook = null;
        inBook = false;
        synopsisBuffer = '';
        inSynopsis = false;
      }
    }
  }
  
  return books;
}

// Main function to download missing covers only
async function downloadMissingCovers() {
  let allBooks;
  
  try {
    allBooks = loadBooksFromTS();
    console.log(`✓ Loaded ${allBooks.length} books from TypeScript file\n`);
  } catch (error) {
    console.error('✗ Error loading books from TS file:', error.message);
    process.exit(1);
  }
  
  // Filter books that don't have covers
  const booksWithoutCovers = allBooks.filter(book => {
    const coverFilename = `${book.id}.jpg`;
    const coverPath = path.join(COVERS_DIR, coverFilename);
    return !fs.existsSync(coverPath);
  });
  
  if (booksWithoutCovers.length === 0) {
    console.log('✓ All books already have covers!\n');
    return;
  }
  
  console.log(`Found ${booksWithoutCovers.length} books without covers:\n`);
  booksWithoutCovers.forEach(book => {
    console.log(`  - ${book.titleEn} (ID: ${book.id})`);
  });
  console.log('\nStarting to download covers using Google Books API only...\n');
  
  const results = [];

  for (let i = 0; i < booksWithoutCovers.length; i++) {
    const book = booksWithoutCovers[i];
    const coverFilename = `${book.id}.jpg`;
    const coverPath = path.join(COVERS_DIR, coverFilename);

    try {
      console.log(`[${i + 1}/${booksWithoutCovers.length}] Searching for: ${book.titleEn}...`);
      
      const coverUrl = await getBookCover(book);

      if (coverUrl) {
        console.log(`  → Found cover, downloading from: ${coverUrl.substring(0, 60)}...`);
        try {
          await downloadImage(coverUrl, coverPath);
          console.log(`  ✓ Downloaded: ${coverFilename}`);
          results.push({ book, success: true, coverUrl });
        } catch (downloadError) {
          console.log(`  ✗ Download failed: ${downloadError.message}`);
          results.push({ book, success: false, error: downloadError.message });
        }
      } else {
        console.log(`  ✗ No cover found from Google Books`);
        results.push({ book, success: false, error: 'No cover found' });
      }

      // Be respectful to the APIs
      if (i < booksWithoutCovers.length - 1) {
        await new Promise(resolve => setTimeout(resolve, DELAY_MS));
      }
    } catch (error) {
      console.error(`  ✗ Error: ${error.message}`);
      results.push({ book, success: false, error: error.message });
    }
  }

  // Summary
  console.log('\n=== Summary ===');
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  console.log(`✓ Successfully downloaded: ${successful}`);
  console.log(`✗ Failed: ${failed}`);

  if (failed > 0) {
    console.log('\nFailed books:');
    results
      .filter(r => !r.success)
      .forEach(r => {
        console.log(`  - ${r.book.titleEn} (${r.book.id}): ${r.error}`);
      });
  }

  console.log('\n💡 Tip: You can manually add covers by placing images in public/covers/ as {id}.jpg');
}

// Run the script
downloadMissingCovers().catch(console.error);
