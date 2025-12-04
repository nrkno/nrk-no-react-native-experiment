import { Image, StyleSheet } from 'react-native';

interface TabIconProps {
    name: 'frontpage' | 'explore' | 'settings';
    focused: boolean;
}

const iconMap = {
    frontpage: {
        active: require('@/assets/images/tab_frontpage__active.png'),
        inactive: require('@/assets/images/tab_frontpage__inactive.png'),
    },
    explore: {
        active: require('@/assets/images/tab_explore__active.png'),
        inactive: require('@/assets/images/tab_explore__inactive.png'),
    },
    settings: {
        active: require('@/assets/images/tab_settings__active.png'),
        inactive: require('@/assets/images/tab_settings__inactive.png'),
    },
};

export function TabIcon({ name, focused }: TabIconProps) {
    const source = focused ? iconMap[name].active : iconMap[name].inactive;

    return <Image source={source} style={styles.icon} />;
}

const styles = StyleSheet.create({
    icon: {
        width: 24,
        height: 24,
    },
});
