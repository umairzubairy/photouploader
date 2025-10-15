import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create database connection
const dbPath = path.join(__dirname, 'photos.db');
const db = new sqlite3.Database(dbPath);

/**
 * Initialize the database with required tables
 */
export function initDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create Album table
      db.run(`
        CREATE TABLE IF NOT EXISTS Album (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          date INTEGER NOT NULL,
          sortOrder INTEGER NOT NULL
        )
      `);

      // Create Photo table
      db.run(`
        CREATE TABLE IF NOT EXISTS Photo (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          filePath TEXT NOT NULL,
          date INTEGER NOT NULL,
          albumId INTEGER,
          FOREIGN KEY (albumId) REFERENCES Album(id)
        )
      `, (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  });
}

/**
 * Gets all albums from the database.
 * @returns {Promise<Array>} A promise that resolves with an array of albums.
 */
export function getAlbums() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM Album ORDER BY date', (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

/**
 * Gets all photos for a given album from the database.
 * @param {number} albumId The ID of the album.
 * @returns {Promise<Array>} A promise that resolves with an array of photos.
 */
export function getPhotosForAlbum(albumId) {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM Photo WHERE albumId = ?', [albumId], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

/**
 * Adds an album to the database.
 * @param {object} album The album to add.
 * @returns {Promise<number>} A promise that resolves with the ID of the new album.
 */
export function addAlbum(album) {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO Album (name, date, sortOrder) VALUES (?, ?, ?)',
      [album.name, album.date, album.sortOrder],
      function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.lastID);
        }
      }
    );
  });
}

/**
 * Adds a photo to the database.
 * @param {object} photo The photo to add.
 * @returns {Promise<number>} A promise that resolves with the ID of the new photo.
 */
export function addPhoto(photo) {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO Photo (filePath, date, albumId) VALUES (?, ?, ?)',
      [photo.filePath, photo.date, photo.albumId],
      function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.lastID);
        }
      }
    );
  });
}

/**
 * Updates the sort order of an album.
 * @param {number} albumId The ID of the album to update.
 * @param {number} sortOrder The new sort order.
 * @returns {Promise<void>} A promise that resolves when the update is complete.
 */
export function updateAlbumSortOrder(albumId, sortOrder) {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE Album SET sortOrder = ? WHERE id = ?',
      [sortOrder, albumId],
      function(err) {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      }
    );
  });
}

export default db;
