import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimatedBackground } from '../components/AnimatedBackground';

export const ChartScreen = () => {
    return (
        <AnimatedBackground>
            <View style={styles.container}>
                <Text style={styles.title}>Natal Chart</Text>
                <Text style={styles.subtitle}>Coming Soon</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>Planetary Positions Visualization</Text>
                </View>
            </View>
        </AnimatedBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
        fontFamily: 'serif',
    },
    subtitle: {
        fontSize: 18,
        color: '#aaa',
        marginBottom: 40,
    },
    placeholder: {
        width: 300,
        height: 300,
        borderRadius: 150,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    placeholderText: {
        color: '#666',
        textAlign: 'center',
    }
});
