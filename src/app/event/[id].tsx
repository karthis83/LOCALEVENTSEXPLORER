import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';

import { openDirections } from '@/services/maps';
import { formatDistanceLabel } from '@/utils/distance';
import { useEventDetailViewModel } from '@/viewmodels/use-event-detail-view-model';

export default function EventDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { event, loading, eventDistance, toggleBookmark } = useEventDetailViewModel(id ?? '');

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.loading}>Loading event details...</Text>
            </SafeAreaView>
        );
    }

    if (!event) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.empty}>Event not found.</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Image source={{ uri: event.imageUrl }} style={styles.heroImage} contentFit="cover" cachePolicy="memory-disk" />

                <Text style={styles.title}>{event.title}</Text>
                <Text style={styles.meta}>{event.locationName}</Text>
                <Text style={styles.meta}>{new Date(event.startTime).toLocaleString()}</Text>
                <Text style={styles.meta}>{formatDistanceLabel(eventDistance)}</Text>

                <Text style={styles.description}>{event.description}</Text>

                <Pressable style={[styles.bookmarkBtn, event.isBookmarked ? styles.bookmarkOn : null]} onPress={toggleBookmark}>
                    <Text style={[styles.bookmarkBtnText, event.isBookmarked ? styles.bookmarkOnText : null]}>
                        {event.isBookmarked ? 'Bookmarked' : 'Add Bookmark'}
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.mapBtn}
                    onPress={() => openDirections(event.latitude, event.longitude, event.title)}>
                    <Text style={styles.mapBtnText}>Open in Maps</Text>
                </Pressable>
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
        gap: 10,
    },
    loading: {
        padding: 16,
        color: '#475569',
    },
    empty: {
        padding: 16,
        color: '#475569',
    },
    heroImage: {
        height: 220,
        borderRadius: 12,
        backgroundColor: '#CBD5E1',
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        color: '#0F172A',
    },
    meta: {
        color: '#475569',
    },
    description: {
        marginTop: 6,
        color: '#1E293B',
        lineHeight: 22,
    },
    bookmarkBtn: {
        marginTop: 6,
        borderWidth: 1,
        borderColor: '#1D4ED8',
        borderRadius: 10,
        alignItems: 'center',
        paddingVertical: 10,
    },
    bookmarkOn: {
        backgroundColor: '#1D4ED8',
    },
    bookmarkBtnText: {
        color: '#1D4ED8',
        fontWeight: '700',
    },
    bookmarkOnText: {
        color: '#FFFFFF',
    },
    mapBtn: {
        backgroundColor: '#0F766E',
        borderRadius: 10,
        alignItems: 'center',
        paddingVertical: 11,
    },
    mapBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
