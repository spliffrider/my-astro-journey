import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { clearUserBirthDate } from '../utils/storage';

export const ProfileScreen = () => {
    const navigation = useNavigation<any>();

    const handleReset = async () => {
        Alert.alert(
            'Reset Data',
            'Are you sure you want to reset your birth date? You will be taken back to the onboarding screen.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset',
                    style: 'destructive',
                    onPress: async () => {
                        await clearUserBirthDate();
                        // Reset navigation to Onboarding, which is in the Root Stack, not the Tab Navigator
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Onboarding' }],
                        });
                    }
                }
            ]
        );
    };

    return (
        <AnimatedBackground>
            <View style={styles.container}>
                <Text style={styles.title}>Profile</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Settings</Text>
                    <TouchableOpacity style={styles.button} onPress={handleReset}>
                        <Text style={styles.buttonText}>Reset Saved Data</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </AnimatedBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 40,
        fontFamily: 'serif',
        alignSelf: 'center',
    },
    section: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        padding: 20,
    },
    sectionTitle: {
        color: '#aaa',
        fontSize: 14,
        textTransform: 'uppercase',
        marginBottom: 20,
    },
    button: {
        backgroundColor: 'rgba(255,59,48,0.2)',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,59,48,0.5)',
    },
    buttonText: {
        color: '#FF3B30',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
