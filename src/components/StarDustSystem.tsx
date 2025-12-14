import React, { useImperativeHandle, forwardRef, useState, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    runOnJS
} from 'react-native-reanimated';

export interface StarDustSystemRef {
    spawn: (x: number, y: number) => void;
}

const Particle = ({ x, y, onComplete }: { x: number, y: number, onComplete: () => void }) => {
    const opacity = useSharedValue(1);
    const scale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    React.useEffect(() => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 50;
        const duration = 500 + Math.random() * 300;

        translateX.value = withTiming(Math.cos(angle) * distance, { duration });
        translateY.value = withTiming(Math.sin(angle) * distance, { duration });
        scale.value = withTiming(0, { duration });
        opacity.value = withTiming(0, { duration }, (finished) => {
            if (finished) runOnJS(onComplete)();
        });
    }, []);

    const style = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateX: x + translateX.value },
            { translateY: y + translateY.value },
            { scale: scale.value }
        ],
    }));

    return <Animated.View style={[styles.particle, style]} />;
};

export const StarDustSystem = forwardRef<StarDustSystemRef, {}>((props, ref) => {
    const [particles, setParticles] = useState<{ id: number, x: number, y: number }[]>([]);
    const [nextId, setNextId] = useState(0);

    const removeParticle = useCallback((id: number) => {
        setParticles(prev => prev.filter(p => p.id !== id));
    }, []);

    useImperativeHandle(ref, () => ({
        spawn: (x, y) => {
            // Spawn multiple particles
            const count = 5 + Math.random() * 5;
            const newParticles: { id: number, x: number, y: number }[] = [];
            for (let i = 0; i < count; i++) {
                newParticles.push({ id: nextId + i, x, y });
            }
            setNextId(prev => prev + count);
            setParticles(prev => [...prev, ...newParticles]);
        }
    }));

    return (
        <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            {particles.map(p => (
                <Particle
                    key={p.id}
                    x={p.x}
                    y={p.y}
                    onComplete={() => removeParticle(p.id)}
                />
            ))}
        </View>
    );
});

const styles = StyleSheet.create({
    particle: {
        position: 'absolute',
        width: 6,
        height: 6,
        backgroundColor: '#ffd700', // Gold/Star color
        borderRadius: 3,
        shadowColor: '#fff',
        shadowOpacity: 0.8,
        shadowRadius: 2,
    },
});
