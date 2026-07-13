import {
    getAllEventRecords,
    getBookmarkedEventRecords,
    getEventRecordById,
    getLastFetchedAt,
    setBookmark,
    setLastFetchedAt,
    upsertEvents,
} from '@/data/database';
import { EventItem } from '@/domain/event';

export const eventRepository = {
    getAll: getAllEventRecords,
    getBookmarked: getBookmarkedEventRecords,
    getById: getEventRecordById,
    getLastFetchedAt,
    async saveRemoteEvents(events: EventItem[], fetchedAt: number) {
        await upsertEvents(events);
        await setLastFetchedAt(fetchedAt);
    },
    toggleBookmark: setBookmark,
};
