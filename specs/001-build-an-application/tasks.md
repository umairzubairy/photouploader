# Tasks: Photo Organizer

**Input**: Design documents from `/specs/001-build-an-application/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create a new Vite project: `npm create vite@latest photo-organizer -- --template vanilla`
- [X] T002 Install dependencies: `npm install`
- [X] T003 [P] Create project structure in `src/` directory: `data/`, `main.js`, `styles.css`, `index.html`
- [X] T004 [P] Install SQLite library: `npm install sqlite3`
- [X] T005 [P] Install Vitest: `npm install -D vitest`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 Setup database connection in `src/data/database.js`
- [X] T007 Create database schema for `Photo` and `Album` tables in `src/data/database.js`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View photos and albums (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to see my photo albums grouped by date on the main page, so I can easily find photos from a specific time.

**Independent Test**: The main page should display albums grouped by date. Clicking on an album should show the photos within it in a tile-like interface.

### Implementation for User Story 1

- [X] T008 [US1] Implement logic to fetch albums from the database in `src/data/database.js`
- [X] T009 [US1] Implement logic to fetch photos for an album from the database in `src/data/database.js`
- [X] T010 [US1] Create the UI for displaying albums on the main page in `src/index.html` and `src/main.js`
- [X] T011 [US1] Create the UI for displaying photos in a tile-like interface in `src/index.html` and `src/main.js`
- [X] T012 [US1] Add styling for the album and photo views in `src/styles.css`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Add photos to the application (Priority: P2)

**Goal**: As a user, I want to add photos to the application, so I can organize them into albums.

**Independent Test**: A user should be able to select photos from their computer and add them to the application.

### Implementation for User Story 2

- [X] T013 [US2] Create the UI for adding photos (e.g., a button) in `src/index.html`
- [X] T014 [US2] Implement logic to open a file dialog and select photos in `src/main.js`
- [X] T015 [US2] Implement logic to read photo metadata (e.g., date) in `src/main.js`
- [X] T016 [US2] Implement logic to add photos and albums to the database in `src/data/database.js`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Re-organize albums (Priority: P3)

**Goal**: As a user, I want to re-organize my albums by dragging and dropping them on the main page, so I can arrange them in a custom order.

**Independent Test**: A user should be able to drag an album from one position to another on the main page, and the new order should be saved.

### Implementation for User Story 3

- [X] T017 [US3] Implement drag-and-drop functionality for albums on the main page in `src/main.js`
- [X] T018 [US3] Implement logic to update the album sort order in the database in `src/data/database.js`

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T019 [P] Add documentation to the code
- [X] T020 [P] Refine the UI and styling in `src/styles.css`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories
