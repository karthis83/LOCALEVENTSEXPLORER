import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatDistanceLabel } from '@/utils/distance';
import { useEventsViewModel } from '@/viewmodels/use-events-view-model';

export default function BookmarksScreen() {
    const router = useRouter();
    const { events, loading, toggleBookmark } = useEventsViewModel(true);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Bookmarked Events</Text>

                {loading ? <Text style={styles.loading}>Loading bookmarks...</Text> : null}

                {!loading && events.length === 0 ? (
                    <Text style={styles.empty}>No bookmarks yet. Save events from the main list.</Text>
                ) : null}

                {events.map((eventItem) => (
                    <View key={eventItem.id} style={styles.card}>
                        <Pressable onPress={() => router.push(`/event/${eventItem.id}`)}>
                            <Image
                                source={{ uri: eventItem.imageUrl }}
                                style={styles.image}
                                contentFit="cover"
                                cachePolicy="memory-disk"
                            />
                        </Pressable>
                        <View style={styles.cardBody}>
                            <Text style={styles.cardTitle}>{eventItem.title}</Text>
                            <Text style={styles.metaText}>{eventItem.locationName}</Text>
                            <Text style={styles.metaText}>{new Date(eventItem.startTime).toLocaleString()}</Text>
                            <Text style={styles.metaText}>{formatDistanceLabel(eventItem.distanceKm)}</Text>

                            <Pressable style={styles.unbookmarkBtn} onPress={() => toggleBookmark(eventItem.id, false)}>
                                <Text style={styles.unbookmarkText}>Remove Bookmark</Text>
                            </Pressable>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    content: {
        padding: 14,
        gap: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0F172A',
    },
    loading: {
        color: '#475569',
    },
    empty: {
        color: '#64748B',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
    },
    image: {
        height: 170,
        backgroundColor: '#CBD5E1',
    },
    cardBody: {
        padding: 10,
        gap: 4,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    metaText: {
        color: '#475569',
        fontSize: 12,
    },
    unbookmarkBtn: {
        marginTop: 6,
        alignSelf: 'flex-start',
        backgroundColor: '#DC2626',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    unbookmarkText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
