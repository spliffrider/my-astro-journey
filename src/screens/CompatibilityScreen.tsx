import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimatedBackground } from '../components/AnimatedBackground';

export const CompatibilityScreen = () => {
    return (
        <AnimatedBackground>
            <View style={styles.container}>
                <Text style={styles.title}>Star Match</Text>
                <Text style={styles.subtitle}>Find your cosmic connection</Text>

                <View style={styles.card}>
                    <Text style={styles.cardText}>Select a sign to see compatibility</Text>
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
    card: {
        width: '100%',
        padding: 40,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        alignItems: 'center',
    },
    cardText: {
        color: '#ccc',
        fontSize: 16,
    }
});
