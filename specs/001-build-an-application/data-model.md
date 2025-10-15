# Data Model: Photo Organizer

## Entities

### Photo

Represents a single photo in the application.

**Fields**:

-   `id` (INTEGER, PRIMARY KEY): A unique identifier for the photo.
-   `filePath` (TEXT, NOT NULL): The absolute path to the photo file on the user's computer.
-   `date` (INTEGER, NOT NULL): The date the photo was taken, stored as a Unix timestamp.
-   `albumId` (INTEGER, FOREIGN KEY): The ID of the album this photo belongs to.

### Album

Represents a collection of photos.

**Fields**:

-   `id` (INTEGER, PRIMARY KEY): A unique identifier for the album.
-   `name` (TEXT, NOT NULL): The name of the album (e.g., "2025-10-14").
-   `date` (INTEGER, NOT NULL): The date of the album, stored as a Unix timestamp.
-   `sortOrder` (INTEGER, NOT NULL): The custom sort order of the album on the main page.
