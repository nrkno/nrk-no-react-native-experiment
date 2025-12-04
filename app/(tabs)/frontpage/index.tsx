import { config } from '@/config';
import { useTheme } from '@/contexts/ThemeContext';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import type { WebViewNavigation } from 'react-native-webview';
import { WebView } from 'react-native-webview';

export default function FrontpageIndex() {
    const router = useRouter();
    const { isDark } = useTheme();
    const webViewRef = useRef<WebView>(null);
    const previousThemeRef = useRef(isDark);
    const hasMountedRef = useRef(false);
    const hasInitialLoadRef = useRef(false);

    const injectedJavaScript = `
        document.cookie = "nrkno-darkmode=${isDark ? 'on' : 'off'}; path=/; domain=.nrk.no";
        true;
    `;

    // Reload WebView when theme changes (but not on first mount)
    useEffect(() => {
        if (hasMountedRef.current && previousThemeRef.current !== isDark) {
            previousThemeRef.current = isDark;
            webViewRef.current?.reload();
        } else {
            previousThemeRef.current = isDark;
        }
    }, [isDark]);

    useFocusEffect(
        useCallback(() => {
            // Reload when tab comes into focus (but not on initial load)
            if (hasInitialLoadRef.current) {
                webViewRef.current?.reload();
            }
        }, []),
    );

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
                injectedJavaScript={injectedJavaScript}
                injectedJavaScriptBeforeContentLoaded={injectedJavaScript}
                onLoad={() => {
                    hasMountedRef.current = true;
                    hasInitialLoadRef.current = true;
                }}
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
