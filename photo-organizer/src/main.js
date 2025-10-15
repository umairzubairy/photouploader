import { getAlbums, getPhotosForAlbum, addAlbum, uploadPhotos } from './data/database.js';

/**
 * Displays all albums on the main page.
 */
async function displayAlbums() {
  const albumsContainer = document.getElementById('albums-container');
  albumsContainer.innerHTML = '';
  
  try {
    const albums = await getAlbums();

    albums.forEach(album => {
      const albumElement = document.createElement('div');
      albumElement.classList.add('album');
      albumElement.dataset.albumId = album.id;
      albumElement.textContent = album.name; // Display album name
      albumElement.draggable = true;
      albumElement.addEventListener('dragstart', () => {
        albumElement.classList.add('dragging');
      });

      albumElement.addEventListener('dragend', () => {
        albumElement.classList.remove('dragging');
      });

      albumElement.addEventListener('click', () => displayPhotos(album.id));
      albumsContainer.appendChild(albumElement);
    });

    albumsContainer.addEventListener('dragover', e => {
      e.preventDefault();
      const afterElement = getDragAfterElement(albumsContainer, e.clientY);
      const dragging = document.querySelector('.dragging');
      if (afterElement == null) {
        albumsContainer.appendChild(dragging);
      } else {
        albumsContainer.insertBefore(dragging, afterElement);
      }

      const albums = [...albumsContainer.querySelectorAll('.album')];
      albums.forEach((album, index) => {
        const albumId = album.dataset.albumId;
        updateAlbumSortOrder(albumId, index);
      });
    });
  } catch (error) {
    console.error('Error loading albums:', error);
    albumsContainer.innerHTML = '<p>Failed to load albums</p>';
  }
}

/**
 * Gets the element after which the dragged element should be placed.
 * @param {HTMLElement} container The container element.
 * @param {number} y The y-coordinate of the mouse.
 * @returns {HTMLElement} The element after which the dragged element should be placed.
 */
function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.album:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

/**
 * Displays all photos for a given album.
 * @param {number} albumId The ID of the album.
 */
async function displayPhotos(albumId) {
  const photosContainer = document.getElementById('photos-container');
  photosContainer.innerHTML = '';
  
  try {
    const photos = await getPhotosForAlbum(albumId);

    photos.forEach(photo => {
      const photoElement = document.createElement('img');
      photoElement.classList.add('photo');
      // Use the server URL for the image path
      photoElement.src = `http://localhost:3001${photo.filePath}`;
      photosContainer.appendChild(photoElement);
    });
  } catch (error) {
    console.error('Error loading photos:', error);
    photosContainer.innerHTML = '<p>Failed to load photos</p>';
  }
}

const addPhotosBtn = document.getElementById('add-photos-btn');

addPhotosBtn.addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.multiple = true;
  input.accept = 'image/*';
  input.addEventListener('change', async () => {
    const files = input.files;
    if (files.length === 0) return;
    
    try {
      await uploadPhotos(files);
      displayAlbums(); // Refresh the album list
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('Failed to upload photos. Please try again.');
    }
  });
  input.click();
});



displayAlbums();
