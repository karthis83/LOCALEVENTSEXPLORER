# Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Screen as Events Screen
    participant VM as Events ViewModel
    participant Service as Event Service
    participant API as Mock API
    participant DB as SQLite

    User->>Screen: Open app / pull to refresh
    Screen->>VM: load(forceRefresh)
    VM->>Service: loadEvents(forceRefresh)

    alt Memory cache fresh
      Service-->>VM: events from memory cache
    else Disk cache fresh (TTL)
      Service->>DB: get events + lastFetchedAt
      Service-->>VM: events from disk cache
    else Network path
      Service->>API: fetch events
      API-->>Service: event list
      Service->>DB: upsert events + set lastFetchedAt
      Service-->>VM: events from network
    end

    alt Network fails
      Service->>DB: load existing cached events
      Service-->>VM: stale events + error message
    end

    VM-->>Screen: render event cards and status
```
