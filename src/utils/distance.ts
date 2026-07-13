const EARTH_RADIUS_KM = 6371;

function toRadians(value: number) {
    return (value * Math.PI) / 180;
}

export function distanceKm(
    from: { latitude: number; longitude: number },
    to: { latitude: number; longitude: number }
) {
    const latDiff = toRadians(to.latitude - from.latitude);
    const lonDiff = toRadians(to.longitude - from.longitude);
    const fromLat = toRadians(from.latitude);
    const toLat = toRadians(to.latitude);

    const a =
        Math.sin(latDiff / 2) * Math.sin(latDiff / 2) +
        Math.cos(fromLat) * Math.cos(toLat) * Math.sin(lonDiff / 2) * Math.sin(lonDiff / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
}

export function formatDistanceLabel(kilometers: number | null) {
    if (kilometers === null) {
        return 'Distance unavailable';
    }
    if (kilometers < 1) {
        return `${Math.round(kilometers * 1000)} m away`;
    }
    return `${kilometers.toFixed(1)} km away`;
}
