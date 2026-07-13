# Architecture Diagram

```mermaid
flowchart TD
    UI[Expo Router Screens\nindex, explore, event detail]
    VM[ViewModels\nuseEventsViewModel\nuseEventDetailViewModel]
    DI[DI Container]
    ES[Event Service\nTTL + fallback strategy]
    API[Mock Events API\nJSON source]
    DB[(SQLite\nevents, bookmarks, meta)]
    BG[Background Refresh Task]
    LOC[Location Service]

    UI --> VM
    VM --> DI
    DI --> ES
    ES --> API
    ES --> DB
    VM --> LOC
    BG --> ES
```

## Pattern
- MVVM style with hooks as view models.
- Dependency injection through a small container (`src/di/container.ts`).
- Repositories isolate persistence from UI.
