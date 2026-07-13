import { EventItem, EventRecord } from '@/domain/event';

export function mergeWithBookmarks(remote: EventItem[], existing: EventRecord[]) {
    const bookmarkedIds = new Set(existing.filter((item) => item.isBookmarked).map((item) => item.id));

    return remote.map((item) => ({
        ...item,
        isBookmarked: bookmarkedIds.has(item.id),
    }));
}
