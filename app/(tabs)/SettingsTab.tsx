import { Text } from '@/components/text';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Switch, View } from 'react-native';

export default function SettingsTab() {
    const { t } = useTranslation();
    const { isDark, toggleTheme } = useTheme();

    return (
        <View style={styles.container}>
            <View style={styles.setting}>
                <Text style={styles.label}>{t('settings.darkMode')}</Text>
                <Switch value={isDark} onValueChange={toggleTheme} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    setting: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        marginBottom: 12,
    },
    label: {
        fontSize: 16,
    },
});
