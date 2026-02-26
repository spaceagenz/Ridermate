import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const GlassCard = ({ children, style }: GlassCardProps) => {
    return (
        <View style={[styles.container, style]}>
            <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill}>
                <LinearGradient
                    colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                    style={styles.gradient}
                />
            </BlurView>
            <View style={styles.content}>{children}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        backgroundColor: 'transparent',
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
    },
    content: {
        padding: 20,
        zIndex: 1,
    },
});
