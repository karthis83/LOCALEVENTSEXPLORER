# Local Events Explorer (Assignment 1)

A React Native app (Expo SDK 57) that lists nearby events, supports bookmarks, and shows event details with distance and map navigation.

## Features
- Nearby events list from a mock API (JSON-backed).
- Event detail screen with:
  - event info
  - distance from current location
  - deep link to Maps navigation
- Bookmarks persisted locally in SQLite.
- Last-fetched events persisted in SQLite.
- TTL cache strategy:
  - in-memory cache (fast path)
  - disk-backed cache using SQLite metadata
- Low-frequency background refresh task.
- Graceful network failure fallback to local data.

## Tech Stack
- React Native + Expo Router
- SQLite (`expo-sqlite`)
- Location (`expo-location`)
- Background refresh (`expo-background-task`, `expo-task-manager`)
- Network awareness (`@react-native-community/netinfo`)
- Image caching (`expo-image`, memory-disk policy)
- Unit tests (`vitest`)

## Project Structure
- `src/app`: screens and routes
- `src/viewmodels`: MVVM hooks
- `src/services`: orchestration and native integrations
- `src/data`: repository, SQLite layer, mock API, JSON source
- `src/domain`: core types
- `src/utils`: pure helper logic
- `src/tests`: unit tests
- `docs`: architecture and engineering docs

## Run Steps
1. Install dependencies:
   - `npm install`
2. Start app:
   - `npm run start`
3. Run on web:
   - `npm run web`
4. Run quality checks:
   - `npm run lint`
   - `npm run test`

## iOS Note
If iOS simulator launch fails on your machine, ensure full Xcode is installed and selected:
- `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`
- `sudo xcodebuild -runFirstLaunch`

## Deliverables
- Source code repo: this repository
- README: this file
- Architecture diagram: `docs/ARCHITECTURE.md`
- Sequence diagram: `docs/SEQUENCE.md`
- Engineering standards: `docs/ENGINEERING_STANDARDS.md`
- Unit tests: `src/tests/*.test.ts` (3 tests)
- Demo video: record a 3-minute walkthrough and add the link here

## Suggested Demo Script (3 minutes)
1. Launch app and show nearby events list.
2. Pull-to-refresh and explain cache source labels.
3. Open an event, show distance and "Open in Maps" deep link.
4. Bookmark/unbookmark from list and detail.
5. Open bookmarks screen and confirm persistence.
6. Briefly explain offline fallback behavior and background refresh.
