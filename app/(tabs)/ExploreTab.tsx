import { TextHeading } from '@/components/text';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ExploreTab() {
    return (
        <View style={styles.container}>
            <TextHeading>Utforsk</TextHeading>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
