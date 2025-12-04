import { NRKLogo } from '@/components/logos/NRKLogo';
import { TextHeading } from '@/components/text';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useSegments } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

type NavbarContent = {
    type: 'logo' | 'text';
    textKey?: string;
};

const navbarConfig: Record<string, NavbarContent> = {
    frontpage: { type: 'logo' },
    explore: { type: 'text', textKey: 'tabBar.explore' },
    settings: { type: 'text', textKey: 'tabBar.settings' },
};

export function Navbar() {
    const { t } = useTranslation();
    const router = useRouter();
    const segments = useSegments();
    const currentTab = segments[segments.length - 1] as string;
    const isDetailView = segments.some((segment) => segment === 'detail');

    const config = navbarConfig[currentTab] || { type: 'logo' };

    const renderContent = () => {
        if (config.type === 'logo') {
            return <NRKLogo />;
        }
        if (config.type === 'text' && config.textKey) {
            return <TextHeading>{t(config.textKey)}</TextHeading>;
        }
        return <NRKLogo />;
    };

    return (
        <View style={styles.navbar}>
            {isDetailView && (
                <Pressable onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name='arrow-back' size={24} color='#000' />
                </Pressable>
            )}
            <View style={styles.content}>{renderContent()}</View>
        </View>
    );
}

const styles = StyleSheet.create({
    navbar: {
        height: 100,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: 10,
        paddingHorizontal: 16,
    },
    content: {
        alignItems: 'center',
    },
    backButton: {
        position: 'absolute',
        left: 16,
        bottom: 10,
    },
});
