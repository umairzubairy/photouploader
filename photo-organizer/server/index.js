import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase, getAlbums, getPhotosForAlbum, addAlbum, addPhoto, updateAlbumSortOrder } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Initialize database
await initDatabase();

// API Routes

// Get all albums
app.get('/api/albums', async (req, res) => {
  try {
    const albums = await getAlbums();
    res.json(albums);
  } catch (error) {
    console.error('Error fetching albums:', error);
    res.status(500).json({ error: 'Failed to fetch albums' });
  }
});

// Get photos for a specific album
app.get('/api/albums/:albumId/photos', async (req, res) => {
  try {
    const albumId = parseInt(req.params.albumId);
    const photos = await getPhotosForAlbum(albumId);
    res.json(photos);
  } catch (error) {
    console.error('Error fetching photos:', error);
    res.status(500).json({ error: 'Failed to fetch photos' });
  }
});

// Add a new album
app.post('/api/albums', async (req, res) => {
  try {
    const { name, date, sortOrder } = req.body;
    const albumId = await addAlbum({ name, date, sortOrder });
    res.json({ id: albumId, name, date, sortOrder });
  } catch (error) {
    console.error('Error adding album:', error);
    res.status(500).json({ error: 'Failed to add album' });
  }
});

// Upload photos
app.post('/api/photos', upload.array('photos', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const results = [];
    
    for (const file of req.files) {
      console.log('file');
      console.log(file);
      
      // file.lastModified is null, use current date/time as fallback
      const photoDate = new Date();
      console.log(photoDate);
      const albumName = photoDate.toISOString().split('T')[0];
      
      // Check if album exists, create if not
      let albums = await getAlbums();
      let album = albums.find(a => a.name === albumName);

      if (!album) {
        const newAlbum = {
          name: albumName,
          date: photoDate.getTime(),
          sortOrder: 0,
        };
        const newAlbumId = await addAlbum(newAlbum);
        album = { id: newAlbumId, ...newAlbum };
      }

      // Add photo to database
      const photo = {
        filePath: `/uploads/${file.filename}`,
        date: photoDate.getTime(),
        albumId: album.id,
      };
      const photoId = await addPhoto(photo);
      results.push({ id: photoId, ...photo });
    }

    res.json(results);
  } catch (error) {
    console.error('Error uploading photos:', error);
    res.status(500).json({ error: 'Failed to upload photos' });
  }
});

// Update album sort order
app.put('/api/albums/:albumId/sort-order', async (req, res) => {
  try {
    const albumId = parseInt(req.params.albumId);
    const { sortOrder } = req.body;
    await updateAlbumSortOrder(albumId, sortOrder);
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating sort order:', error);
    res.status(500).json({ error: 'Failed to update sort order' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
