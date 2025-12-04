import { Navbar } from '@/components/navbar/Navbar';
import { TabIcon } from '@/components/TabIcon';
import '@/config/i18n';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/use-auth';
import { useFonts } from 'expo-font';
import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

export default function RootLayout() {
    const { t } = useTranslation();
    const { isSignedIn, username } = useAuth();

    const [fontsLoaded] = useFonts({
        'NRKSans-Variable': require('../assets/fonts/NRKSans_Variable.otf'),
    });

    if (!fontsLoaded) {
        return null;
    }

    const getSettingsTitle = () => {
        if (!isSignedIn) {
            return t('tabBar.login');
        }
        return username || '';
    };

    return (
        <ThemeProvider>
            <View style={styles.container}>
                <Navbar />

                <View style={styles.main}>
                    <Tabs
                        screenOptions={{
                            tabBarStyle: {
                                height: 100,
                            },
                            headerShown: false,
                        }}
                    >
                        <Tabs.Screen
                            name='(tabs)/frontpage'
                            options={{
                                title: t('tabBar.frontpage'),
                                tabBarIcon: ({ focused }) => <TabIcon name='frontpage' focused={focused} />,
                            }}
                        />
                        <Tabs.Screen
                            name='(tabs)/ExploreTab'
                            options={{
                                title: t('tabBar.explore'),
                                tabBarIcon: ({ focused }) => <TabIcon name='explore' focused={focused} />,
                            }}
                        />
                        <Tabs.Screen
                            name='(tabs)/SettingsTab'
                            options={{
                                title: getSettingsTitle(),
                                tabBarIcon: ({ focused }) => <TabIcon name='settings' focused={focused} />,
                            }}
                        />
                    </Tabs>
                </View>
            </View>
        </ThemeProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    main: {
        flex: 1,
    },
});
