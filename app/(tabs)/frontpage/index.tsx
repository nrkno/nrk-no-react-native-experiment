import { config } from '@/config';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import type { WebViewNavigation } from 'react-native-webview';
import { WebView } from 'react-native-webview';

export default function FrontpageIndex() {
    const router = useRouter();
    const webViewRef = useRef<WebView>(null);

    const handleShouldStartLoadWithRequest = (request: WebViewNavigation) => {
        // Allow the initial page load
        if (request.url === config.nrkUrl) {
            return true;
        }

        // For any other navigation, prevent it and open in detail view
        router.push({
            pathname: '/(tabs)/frontpage/detail',
            params: { url: request.url },
        });

        return false;
    };

    return (
        <View style={styles.container}>
            <WebView
                ref={webViewRef}
                source={{ uri: config.nrkUrl }}
                style={styles.webview}
                onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    webview: {
        flex: 1,
    },
});
