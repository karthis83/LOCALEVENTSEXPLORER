import { Linking, Platform } from 'react-native';

export async function openDirections(latitude: number, longitude: number, label: string) {
    const encodedLabel = encodeURIComponent(label);
    const appleUrl = `http://maps.apple.com/?ll=${latitude},${longitude}&q=${encodedLabel}`;
    const googleUrl = `geo:${latitude},${longitude}?q=${latitude},${longitude}(${encodedLabel})`;
    const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

    const url = Platform.select({
        ios: appleUrl,
        android: googleUrl,
        default: webUrl,
    });

    if (!url) {
        return;
    }

    await Linking.openURL(url);
}
