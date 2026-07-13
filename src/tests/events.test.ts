import { describe, expect, it } from 'vitest';

import { EventItem, EventRecord } from '@/domain/event';
import { mergeWithBookmarks } from '@/utils/events';

describe('mergeWithBookmarks', () => {
    it('preserves bookmarked state for matching ids', () => {
        const remote: EventItem[] = [
            {
                id: 'a',
                title: 'A',
                locationName: 'L1',
                startTime: '2026-07-10T12:00:00.000Z',
                imageUrl: 'x',
                latitude: 1,
                longitude: 1,
                description: 'd',
            },
            {
                id: 'b',
                title: 'B',
                locationName: 'L2',
                startTime: '2026-07-10T12:00:00.000Z',
                imageUrl: 'y',
                latitude: 2,
                longitude: 2,
                description: 'd',
            },
        ];

        const existing: EventRecord[] = [
            { ...remote[0], isBookmarked: true },
            { ...remote[1], isBookmarked: false },
        ];

        const merged = mergeWithBookmarks(remote, existing);

        expect(merged.find((item) => item.id === 'a')?.isBookmarked).toBe(true);
        expect(merged.find((item) => item.id === 'b')?.isBookmarked).toBe(false);
    });
});
