import { describe, expect, it } from 'vitest';

import { isCacheFresh } from '@/utils/cache';

describe('isCacheFresh', () => {
    it('returns true only when within TTL', () => {
        const now = 10_000;

        expect(isCacheFresh(9_500, 1_000, now)).toBe(true);
        expect(isCacheFresh(8_000, 1_000, now)).toBe(false);
        expect(isCacheFresh(null, 1_000, now)).toBe(false);
    });
});
