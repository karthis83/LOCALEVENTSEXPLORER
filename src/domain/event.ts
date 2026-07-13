export type EventItem = {
    id: string;
    title: string;
    locationName: string;
    startTime: string;
    imageUrl: string;
    latitude: number;
    longitude: number;
    description: string;
};

export type EventRecord = EventItem & {
    isBookmarked: boolean;
};

export type EventsLoadResult = {
    events: EventRecord[];
    source: 'memory-cache' | 'disk-cache' | 'network' | 'database-fallback';
    stale: boolean;
    error?: string;
};
