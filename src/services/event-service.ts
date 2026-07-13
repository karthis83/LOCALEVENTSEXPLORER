import NetInfo from '@react-native-community/netinfo';

import { eventRepository } from '@/data/event-repository';
import { fetchEventsFromApi } from '@/data/mock-events-api';
import { EventRecord, EventsLoadResult } from '@/domain/event';
import { isCacheFresh } from '@/utils/cache';

export const EVENTS_CACHE_TTL_MS = 5 * 60 * 1000;

type MemoryCache = {
    events: EventRecord[];
    fetchedAt: number;
};

let memoryCache: MemoryCache | null = null;

export const eventService = {
    async loadEvents(forceRefresh = false): Promise<EventsLoadResult> {
        const now = Date.now();

        if (!forceRefresh && memoryCache && isCacheFresh(memoryCache.fetchedAt, EVENTS_CACHE_TTL_MS, now)) {
            return { events: memoryCache.events, source: 'memory-cache', stale: false };
        }

        const diskFetchedAt = await eventRepository.getLastFetchedAt();
        if (!forceRefresh && isCacheFresh(diskFetchedAt, EVENTS_CACHE_TTL_MS, now)) {
            const local = await eventRepository.getAll();
            memoryCache = { events: local, fetchedAt: diskFetchedAt ?? now };
            return { events: local, source: 'disk-cache', stale: false };
        }

        try {
            const state = await NetInfo.fetch();
            const remote = await fetchEventsFromApi(Boolean(state.isConnected));
            await eventRepository.saveRemoteEvents(remote, now);

            const merged = await eventRepository.getAll();
            memoryCache = { events: merged, fetchedAt: now };
            return { events: merged, source: 'network', stale: false };
        } catch (error) {
            const fallback = await eventRepository.getAll();
            const message = error instanceof Error ? error.message : 'Failed to fetch events.';

            if (fallback.length === 0) {
                return { events: [], source: 'database-fallback', stale: true, error: message };
            }

            memoryCache = { events: fallback, fetchedAt: diskFetchedAt ?? now };
            return { events: fallback, source: 'database-fallback', stale: true, error: message };
        }
    },

    async toggleBookmark(eventId: string, bookmarked: boolean) {
        await eventRepository.toggleBookmark(eventId, bookmarked);
        if (memoryCache) {
            const nextEvents = memoryCache.events.map((item) =>
                item.id === eventId ? { ...item, isBookmarked: bookmarked } : item
            );
            memoryCache = {
                ...memoryCache,
                events: nextEvents,
            };
        }
    },

    async getEventById(eventId: string) {
        return eventRepository.getById(eventId);
    },

    async getBookmarkedEvents() {
        return eventRepository.getBookmarked();
    },
};
