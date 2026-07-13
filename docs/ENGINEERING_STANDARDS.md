# Engineering Standards

## Architecture
- Use MVVM boundaries: screen components are view-only; hooks in `src/viewmodels` own orchestration.
- Keep side effects in services or repositories, not in components.
- Use DI through `src/di/container.ts` for testability and replacement.

## Data and Caching
- SQLite is source of truth for persisted events/bookmarks.
- API response freshness uses TTL (5 minutes) with in-memory + disk-backed checks.
- On network errors, always fall back to local DB and surface non-blocking error status.

## Native Features
- Ask for location permission only when needed.
- Deep link to platform maps apps for navigation.
- Register low-frequency background refresh where supported.

## Quality
- Lint must pass: `npm run lint`.
- Unit tests must pass: `npm run test`.
- Keep pure logic in utility functions for deterministic tests.

## Code Style
- TypeScript strict mode enabled.
- Keep files focused by responsibility and feature.
- Prefer explicit names and small composable functions.
