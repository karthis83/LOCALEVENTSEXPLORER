import { useCallback, useEffect, useState } from 'react';

import { container } from '@/di/container';
import { EventRecord } from '@/domain/event';
import { Coordinates, getCurrentCoordinates } from '@/services/location-service';
import { distanceKm } from '@/utils/distance';

export function useEventDetailViewModel(eventId: string) {
    const [event, setEvent] = useState<EventRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const [location, setLocation] = useState<Coordinates | null>(null);

    const load = useCallback(async () => {
        try {
            const [eventRecord, coords] = await Promise.all([
                container.eventService.getEventById(eventId),
                getCurrentCoordinates(),
            ]);
            setEvent(eventRecord);
            setLocation(coords);
        } finally {
            setLoading(false);
        }
    }, [eventId]);

    const toggleBookmark = useCallback(async () => {
        if (!event) {
            return;
        }

        const nextValue = !event.isBookmarked;
        await container.eventService.toggleBookmark(event.id, nextValue);
        setEvent({ ...event, isBookmarked: nextValue });
    }, [event]);

    useEffect(() => {
        const runLoad = async () => {
            await load();
        };
        void runLoad();
    }, [load]);

    const eventDistance =
        event && location
            ? distanceKm(location, {
                latitude: event.latitude,
                longitude: event.longitude,
            })
            : null;

    return {
        event,
        loading,
        eventDistance,
        toggleBookmark,
        reload: load,
    };
}
