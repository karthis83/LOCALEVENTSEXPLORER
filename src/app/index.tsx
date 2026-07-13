import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { RefreshControl, SafeAreaView, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';

import { formatDistanceLabel } from '@/utils/distance';
import { useEventsViewModel } from '@/viewmodels/use-events-view-model';

export default function EventsScreen() {
  const router = useRouter();
  const { events, loading, refreshing, refresh, error, source, isStale, toggleBookmark } =
    useEventsViewModel(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Local Events</Text>
            <Text style={styles.subtitle}>Discover nearby events.</Text>
          </View>
          <Link href="/explore" asChild>
            <Pressable style={styles.bookmarksButton}>
              <Text style={styles.bookmarksButtonText}>Bookmarks</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusText}>Source: {source ?? 'loading'}</Text>
          <Text style={styles.statusText}>Stale data: {isStale ? 'Yes' : 'No'}</Text>
          {error ? <Text style={styles.errorText}>Network warning: {error}</Text> : null}
        </View>

        {loading ? <Text style={styles.loading}>Loading events...</Text> : null}

        {events.map((eventItem) => (
          <Pressable
            key={eventItem.id}
            onPress={() => router.push(`/event/${eventItem.id}`)}
            style={styles.card}>
            <Image source={{ uri: eventItem.imageUrl }} style={styles.cardImage} contentFit="cover" cachePolicy="memory-disk" />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{eventItem.title}</Text>
              <Text style={styles.metaText}>{eventItem.locationName}</Text>
              <Text style={styles.metaText}>{new Date(eventItem.startTime).toLocaleString()}</Text>
              <Text style={styles.metaText}>{formatDistanceLabel(eventItem.distanceKm)}</Text>

              <Pressable
                style={[styles.bookmarkToggle, eventItem.isBookmarked ? styles.bookmarked : null]}
                onPress={() => toggleBookmark(eventItem.id, !eventItem.isBookmarked)}>
                <Text
                  style={[
                    styles.bookmarkToggleText,
                    eventItem.isBookmarked ? styles.bookmarkedText : null,
                  ]}>
                  {eventItem.isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FA',
  },
  content: {
    padding: 14,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0D1B2A',
  },
  subtitle: {
    marginTop: 2,
    color: '#415A77',
  },
  bookmarksButton: {
    backgroundColor: '#1B4965',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  bookmarksButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statusCard: {
    backgroundColor: '#EAF1F7',
    borderRadius: 10,
    padding: 10,
    gap: 2,
  },
  statusText: {
    color: '#274C77',
    fontSize: 12,
  },
  errorText: {
    color: '#9F1239',
    fontSize: 12,
  },
  loading: {
    color: '#415A77',
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  cardImage: {
    height: 180,
    backgroundColor: '#CBD5E1',
  },
  cardBody: {
    padding: 10,
    gap: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#102A43',
  },
  metaText: {
    color: '#486581',
    fontSize: 12,
  },
  bookmarkToggle: {
    marginTop: 6,
    alignSelf: 'flex-start',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1B4965',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  bookmarked: {
    backgroundColor: '#1B4965',
  },
  bookmarkToggleText: {
    color: '#1B4965',
    fontWeight: '700',
  },
  bookmarkedText: {
    color: '#FFFFFF',
  },
});
