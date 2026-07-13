import { useCallback, useEffect, useMemo, useState } from 'react';

import { container } from '@/di/container';
import { EventRecord } from '@/domain/event';
import { registerBackgroundRefresh } from '@/services/background-refresh';
import { Coordinates, getCurrentCoordinates } from '@/services/location-service';
import { distanceKm } from '@/utils/distance';

type EventWithDistance = EventRecord & {
    distanceKm: number | null;
};

export function useEventsViewModel(bookmarksOnly = false) {
    const [events, setEvents] = useState<EventRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [source, setSource] = useState<string | null>(null);
    const [isStale, setIsStale] = useState(false);
    const [location, setLocation] = useState<Coordinates | null>(null);

    const load = useCallback(
        async (forceRefresh = false) => {
            const result = await container.eventService.loadEvents(forceRefresh);
            setError(result.error ?? null);
            setSource(result.source);
            setIsStale(result.stale);

            if (bookmarksOnly) {
                setEvents(result.events.filter((item) => item.isBookmarked));
            } else {
                setEvents(result.events);
            }
        },
        [bookmarksOnly]
    );

    const refresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await load(true);
        } finally {
            setRefreshing(false);
        }
    }, [load]);

    const toggleBookmark = useCallback(
        async (eventId: string, bookmarked: boolean) => {
            await container.eventService.toggleBookmark(eventId, bookmarked);
            if (bookmarksOnly && !bookmarked) {
                setEvents((previous) => previous.filter((eventItem) => eventItem.id !== eventId));
                return;
            }

            setEvents((previous) =>
                previous.map((eventItem) =>
                    eventItem.id === eventId ? { ...eventItem, isBookmarked: bookmarked } : eventItem
                )
            );
        },
        [bookmarksOnly]
    );

    useEffect(() => {
        let mounted = true;

        const bootstrap = async () => {
            setLoading(true);

            try {
                await registerBackgroundRefresh();
                const coords = await getCurrentCoordinates();
                if (mounted) {
                    setLocation(coords);
                }

                await load(false);
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        bootstrap();

        return () => {
            mounted = false;
        };
    }, [load]);

    const eventsWithDistance: EventWithDistance[] = useMemo(() => {
        if (!location) {
            return events.map((eventItem) => ({ ...eventItem, distanceKm: null }));
        }

        return events.map((eventItem) => ({
            ...eventItem,
            distanceKm: distanceKm(location, {
                latitude: eventItem.latitude,
                longitude: eventItem.longitude,
            }),
        }));
    }, [events, location]);

    return {
        events: eventsWithDistance,
        loading,
        refreshing,
        error,
        source,
        isStale,
        refresh,
        toggleBookmark,
    };
}
