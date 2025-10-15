# Photo Organizer

A web application for organizing photos into albums with persistent storage using SQLite3. The application consists of a Node.js backend server and a Vite-based frontend client.

## Features

- Upload multiple photos at once
- Automatic album creation based on photo dates
- Drag and drop album reordering
- Persistent data storage using SQLite3
- RESTful API backend
- Modern, responsive UI
- File upload with image validation

## Project Structure

```
photo-organizer/
├── server/                 # Backend server files
│   ├── index.js           # Express server and API routes
│   ├── database.js        # SQLite3 database operations
│   ├── uploads/           # Directory for uploaded photos
│   └── photos.db          # SQLite3 database file (created automatically)
├── src/                   # Frontend source files
│   ├── main.js           # Main application logic
│   ├── data/
│   │   └── database.js   # API client functions
│   └── index.html        # HTML template
├── index.html            # Main HTML file
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## Prerequisites

- Node.js (version 20.17.0 or higher)
- npm (version 10.8.2 or higher)

## Installation

1. Navigate to the project directory:
   ```bash
   cd C:\umair\working\AIAD\githubSpecKitProject\project2\photo-organizer
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Option 1: Run Both Server and Client Simultaneously (Recommended)

Run both the backend server and frontend development server at the same time:

```bash
npm run dev:full
```

This will start:
- Backend server on http://localhost:3001
- Frontend development server on http://localhost:5173

### Option 2: Run Server and Client Separately

#### Start the Backend Server

In the project root directory, run:

```bash
npm run server
```

The server will start on http://localhost:3001 and you'll see:
```
Server running on http://localhost:3001
```

#### Start the Frontend Client

In a new terminal window, navigate to the same directory and run:

```bash
npm run dev
```

The frontend will start on http://localhost:5173 and you'll see:
```
  VITE v7.1.7  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Usage

1. **Open the Application**: Navigate to http://localhost:5173 in your web browser

2. **Upload Photos**: 
   - Click the "Add Photos" button
   - Select one or more image files from your computer
   - Photos will be automatically uploaded and organized

3. **View Albums**: 
   - Albums are automatically created based on the upload date
   - Each album is displayed as a card in the left panel

4. **View Photos**: 
   - Click on any album to view its photos in the right panel
   - Photos are displayed in a responsive grid layout

5. **Reorder Albums**: 
   - Drag and drop albums to reorder them
   - The new order will be saved to the database

## Data Storage

- **Photos**: Stored in `server/uploads/` directory with unique filenames
- **Database**: SQLite3 database stored as `server/photos.db`
- **Persistence**: All data persists between server restarts
- **File Types**: Only image files (PNG, JPG, GIF, etc.) are accepted

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/albums` - Retrieve all albums
- `GET /api/albums/:id/photos` - Get photos for a specific album
- `POST /api/albums` - Create a new album
- `POST /api/photos` - Upload photos (multipart/form-data)
- `PUT /api/albums/:id/sort-order` - Update album sort order

## Development Commands

```bash
# Install dependencies
npm install

# Start backend server only
npm run server

# Start frontend development server only
npm run dev

# Start both server and client
npm run dev:full

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Server Issues

- **Port 3001 already in use**: Change the PORT environment variable or stop other services using port 3001
- **Database errors**: Delete `server/photos.db` to reset the database
- **Upload errors**: Ensure the `server/uploads/` directory exists and has write permissions

### Client Issues

- **Port 5173 already in use**: Vite will automatically use the next available port
- **API connection errors**: Ensure the backend server is running on port 3001
- **CORS errors**: The server includes CORS middleware to allow cross-origin requests

### File Upload Issues

- **Invalid file type**: Only image files are accepted (PNG, JPG, GIF, etc.)
- **File too large**: Check multer configuration for file size limits
- **Upload directory**: Ensure `server/uploads/` directory exists

## Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **File Upload**: Multer
- **Build Tool**: Vite
- **Development**: Concurrently (for running multiple processes)

## File Paths

- **Project Root**: `C:\umair\working\AIAD\githubSpecKitProject\project2\photo-organizer`
- **Server Files**: `C:\umair\working\AIAD\githubSpecKitProject\project2\photo-organizer\server\`
- **Upload Directory**: `C:\umair\working\AIAD\githubSpecKitProject\project2\photo-organizer\server\uploads\`
- **Database File**: `C:\umair\working\AIAD\githubSpecKitProject\project2\photo-organizer\server\photos.db`
