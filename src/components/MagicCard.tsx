import React, { useRef } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableWithoutFeedback } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

interface Props {
    title: string;
    content: string;
    onTouch: (x: number, y: number) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = 400;

export const MagicCard = ({ title, content, onTouch }: Props) => {
    const scale = useSharedValue(1);
    const rotateX = useSharedValue(0);
    const rotateY = useSharedValue(0);

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const handlePress = async (event: any) => {
        const { locationX, locationY, pageX, pageY } = event.nativeEvent;
        onTouch(pageX, pageY);
        await Haptics.selectionAsync();

        // 3D tilt effect attempt (simplified)
        rotateX.value = withSequence(withTiming(5, { duration: 100 }), withTiming(0));
    };

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: scale.value },
                { rotateX: `${rotateX.value}deg` },
                { rotateY: `${rotateY.value}deg` },
                { perspective: 1000 }
            ]
        };
    });

    return (
        <TouchableWithoutFeedback
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handlePress}
        >
            <Animated.View style={[styles.cardContainer, animatedStyle]}>
                <LinearGradient
                    colors={['#4c669f', '#3b5998', '#192f6a']}
                    style={styles.gradient}
                >
                    <View style={styles.innerContent}>
                        <Text style={styles.title}>{title}</Text>
                        <View style={styles.divider} />
                        <Text style={styles.content}>{content}</Text>
                        <View style={styles.decoration} />
                    </View>
                </LinearGradient>
            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 20,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    gradient: {
        flex: 1,
        borderRadius: 20,
        padding: 2, // Border effect
    },
    innerContent: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)', // Glassmorphism backdrop
        borderRadius: 18,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 32,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 20,
        fontFamily: 'serif',
    },
    divider: {
        width: 50,
        height: 2,
        backgroundColor: 'rgba(255,255,255,0.5)',
        marginBottom: 20,
    },
    content: {
        fontSize: 18,
        color: '#eee',
        textAlign: 'center',
        lineHeight: 28,
        fontStyle: 'italic',
    },
    decoration: {
        marginTop: 40,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
        shadowColor: '#fff',
        shadowOpacity: 1,
        shadowRadius: 10,
    }
});
