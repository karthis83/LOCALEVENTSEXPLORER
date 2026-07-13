export function isCacheFresh(lastFetchedAt: number | null, ttlMs: number, now = Date.now()) {
    if (!lastFetchedAt) {
        return false;
    }
    return now - lastFetchedAt <= ttlMs;
}
