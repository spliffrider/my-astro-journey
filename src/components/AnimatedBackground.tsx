import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const STAR_COUNT = 30;

const Star = ({ index }: { index: number }) => {
    const opacity = useSharedValue(Math.random());
    const scale = useSharedValue(Math.random() * 0.5 + 0.5);

    const x = Math.random() * width;
    const y = Math.random() * height;

    useEffect(() => {
        opacity.value = withRepeat(
            withTiming(Math.random() * 0.5 + 0.2, {
                duration: 2000 + Math.random() * 2000,
                easing: Easing.inOut(Easing.ease)
            }),
            -1,
            true
        );
    }, []);

    const style = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
        left: x,
        top: y,
    }));

    return <Animated.View style={[styles.star, style]} />;
};

export const AnimatedBackground = ({ children }: { children?: React.ReactNode }) => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']}
                style={StyleSheet.absoluteFillObject}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            {Array.from({ length: STAR_COUNT }).map((_, i) => (
                <Star key={i} index={i} />
            ))}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    star: {
        position: 'absolute',
        width: 2,
        height: 2,
        backgroundColor: '#FFF',
        borderRadius: 1,
    },
});
