import { describe, expect, it } from 'vitest';

import { distanceKm } from '@/utils/distance';

describe('distanceKm', () => {
    it('returns about 559 km between SF and LA coordinates', () => {
        const kilometers = distanceKm(
            { latitude: 37.7749, longitude: -122.4194 },
            { latitude: 34.0522, longitude: -118.2437 }
        );

        expect(kilometers).toBeGreaterThan(540);
        expect(kilometers).toBeLessThan(580);
    });
});
