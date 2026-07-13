import * as SQLite from 'expo-sqlite';

import { EventItem, EventRecord } from '@/domain/event';

const DB_NAME = 'local-events.db';
const META_LAST_FETCHED_AT = 'events:lastFetchedAt';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

type EventRow = {
    id: string;
    title: string;
    location_name: string;
    start_time: string;
    image_url: string;
    latitude: number;
    longitude: number;
    description: string;
};

type EventRecordRow = EventRow & {
    is_bookmarked: number;
};

function rowToEvent(row: EventRow): EventItem {
    return {
        id: row.id,
        title: row.title,
        locationName: row.location_name,
        startTime: row.start_time,
        imageUrl: row.image_url,
        latitude: row.latitude,
        longitude: row.longitude,
        description: row.description,
    };
}

function rowToEventRecord(row: EventRecordRow): EventRecord {
    return {
        ...rowToEvent(row),
        isBookmarked: Boolean(row.is_bookmarked),
    };
}

async function migrate(db: SQLite.SQLiteDatabase) {
    await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      location_name TEXT NOT NULL,
      start_time TEXT NOT NULL,
      image_url TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      description TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      event_id TEXT PRIMARY KEY NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY(event_id) REFERENCES events(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );
  `);
}

export async function getDb() {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync(DB_NAME).then(async (db) => {
            await migrate(db);
            return db;
        });
    }

    return dbPromise;
}

export async function upsertEvents(events: EventItem[]) {
    const db = await getDb();

    for (const item of events) {
        await db.runAsync(
            `INSERT INTO events (
         id, title, location_name, start_time, image_url, latitude, longitude, description
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         title=excluded.title,
         location_name=excluded.location_name,
         start_time=excluded.start_time,
         image_url=excluded.image_url,
         latitude=excluded.latitude,
         longitude=excluded.longitude,
         description=excluded.description`,
            item.id,
            item.title,
            item.locationName,
            item.startTime,
            item.imageUrl,
            item.latitude,
            item.longitude,
            item.description
        );
    }
}

export async function getAllEventRecords() {
    const db = await getDb();
    const rows = await db.getAllAsync<EventRecordRow>(
        `SELECT e.*, CASE WHEN b.event_id IS NULL THEN 0 ELSE 1 END AS is_bookmarked
       FROM events e
       LEFT JOIN bookmarks b ON b.event_id = e.id
       ORDER BY datetime(e.start_time) ASC`
    );
    return rows.map(rowToEventRecord);
}

export async function getBookmarkedEventRecords() {
    const db = await getDb();
    const rows = await db.getAllAsync<EventRecordRow>(
        `SELECT e.*, 1 AS is_bookmarked
       FROM events e
       INNER JOIN bookmarks b ON b.event_id = e.id
       ORDER BY datetime(e.start_time) ASC`
    );
    return rows.map(rowToEventRecord);
}

export async function getEventRecordById(eventId: string) {
    const db = await getDb();
    const row = await db.getFirstAsync<EventRecordRow>(
        `SELECT e.*, CASE WHEN b.event_id IS NULL THEN 0 ELSE 1 END AS is_bookmarked
       FROM events e
       LEFT JOIN bookmarks b ON b.event_id = e.id
       WHERE e.id = ?`,
        eventId
    );

    return row ? rowToEventRecord(row) : null;
}

export async function setBookmark(eventId: string, bookmarked: boolean) {
    const db = await getDb();

    if (bookmarked) {
        await db.runAsync(
            `INSERT INTO bookmarks (event_id, created_at)
       VALUES (?, ?)
       ON CONFLICT(event_id) DO NOTHING`,
            eventId,
            Date.now()
        );
    } else {
        await db.runAsync('DELETE FROM bookmarks WHERE event_id = ?', eventId);
    }
}

export async function getLastFetchedAt() {
    const db = await getDb();
    const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM meta WHERE key = ?', META_LAST_FETCHED_AT);
    return row ? Number(row.value) : null;
}

export async function setLastFetchedAt(timestamp: number) {
    const db = await getDb();
    await db.runAsync(
        `INSERT INTO meta (key, value)
     VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
        META_LAST_FETCHED_AT,
        String(timestamp)
    );
}
