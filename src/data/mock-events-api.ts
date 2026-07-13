import seedEvents from '@/data/events.json';
import { EventItem } from '@/domain/event';

const NETWORK_DELAY_MS = 300;
const FAILURE_RATE = 0.15;

function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchEventsFromApi(allowNetwork = true): Promise<EventItem[]> {
    await sleep(NETWORK_DELAY_MS);

    if (!allowNetwork) {
        throw new Error('Network unavailable.');
    }

    if (Math.random() < FAILURE_RATE) {
        throw new Error('Temporary API failure.');
    }

    return [...(seedEvents as EventItem[])].sort((a, b) => {
        return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
    });
}
