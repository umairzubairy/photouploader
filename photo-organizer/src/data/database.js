const API_BASE_URL = 'http://localhost:3001/api';

/**
 * Gets all albums from the server.
 * @returns {Promise<Array>} A promise that resolves with an array of albums.
 */
export async function getAlbums() {
  const response = await fetch(`${API_BASE_URL}/albums`);
  if (!response.ok) {
    throw new Error('Failed to fetch albums');
  }
  return response.json();
}

/**
 * Gets all photos for a given album from the server.
 * @param {number} albumId The ID of the album.
 * @returns {Promise<Array>} A promise that resolves with an array of photos.
 */
export async function getPhotosForAlbum(albumId) {
  const response = await fetch(`${API_BASE_URL}/albums/${albumId}/photos`);
  if (!response.ok) {
    throw new Error('Failed to fetch photos');
  }
  return response.json();
}

/**
 * Adds an album to the server.
 * @param {object} album The album to add.
 * @returns {Promise<number>} A promise that resolves with the ID of the new album.
 */
export async function addAlbum(album) {
  const response = await fetch(`${API_BASE_URL}/albums`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(album),
  });
  if (!response.ok) {
    throw new Error('Failed to add album');
  }
  const result = await response.json();
  return result.id;
}

/**
 * Uploads photos to the server.
 * @param {FileList} files The files to upload.
 * @returns {Promise<Array>} A promise that resolves with an array of uploaded photos.
 */
export async function uploadPhotos(files) {
  const formData = new FormData();
  for (const file of files) {
    formData.append('photos', file);
  }

  const response = await fetch(`${API_BASE_URL}/photos`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    throw new Error('Failed to upload photos');
  }
  return response.json();
}

/**
 * Updates the sort order of an album.
 * @param {number} albumId The ID of the album to update.
 * @param {number} sortOrder The new sort order.
 * @returns {Promise<void>} A promise that resolves when the update is complete.
 */
export async function updateAlbumSortOrder(albumId, sortOrder) {
  const response = await fetch(`${API_BASE_URL}/albums/${albumId}/sort-order`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sortOrder }),
  });
  if (!response.ok) {
    throw new Error('Failed to update sort order');
  }
}