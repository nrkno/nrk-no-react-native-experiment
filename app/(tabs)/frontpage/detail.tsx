import { useTheme } from '@/contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { WebViewNavigation } from 'react-native-webview';
import { WebView } from 'react-native-webview';

export default function FrontpageDetail() {
    const { url } = useLocalSearchParams<{ url: string }>();
    const navigation = useNavigation();
    const { isDark } = useTheme();
    const webViewRef = useRef<WebView>(null);
    const [canGoBack, setCanGoBack] = useState(false);

    const injectedJavaScript = `
        document.cookie = "nrkno-darkmode=${isDark ? 'on' : 'off'}; path=/; domain=.nrk.no";
        true;
    `;

    // Reload WebView when theme changes
    useEffect(() => {
        webViewRef.current?.reload();
    }, [isDark]);

    const handleNavigationStateChange = (navState: WebViewNavigation) => {
        setCanGoBack(navState.canGoBack);
    };

    // Override the back button behavior
    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', (e) => {
            // If the WebView can go back, prevent the default back action
            if (canGoBack && webViewRef.current) {
                e.preventDefault();
                webViewRef.current.goBack();
            }
        });

        return unsubscribe;
    }, [canGoBack, navigation]);

    return (
        <View style={styles.container}>
            <WebView
                ref={webViewRef}
                source={{ uri: url || '' }}
                style={styles.webview}
                onNavigationStateChange={handleNavigationStateChange}
                injectedJavaScript={injectedJavaScript}
                injectedJavaScriptBeforeContentLoaded={injectedJavaScript}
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
