import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import * as Haptics from 'expo-haptics';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { getZodiacSign } from '../utils/zodiac';
import { saveUserBirthDate } from '../utils/storage';
import { RootStackParamList } from '../navigation/types';

type Props = StackScreenProps<RootStackParamList, 'Onboarding'>;

export const OnboardingScreen = ({ navigation }: Props) => {
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    const monthRef = useRef<TextInput>(null);
    const yearRef = useRef<TextInput>(null);

    const handleDayChange = (text: string) => {
        setDay(text);
        if (text.length === 2) {
            monthRef.current?.focus();
        }
    };

    const handleMonthChange = (text: string) => {
        setMonth(text);
        if (text.length === 2) {
            yearRef.current?.focus();
        }
    };

    const handleContinue = async () => {
        const d = parseInt(day);
        const m = parseInt(month);
        const y = parseInt(year);

        if (isNaN(d) || isNaN(m) || isNaN(y)) {
            Alert.alert('Invalid Date', 'Please enter a valid date.');
            return;
        }

        const date = new Date(y, m - 1, d);
        // Basic validation
        if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
            Alert.alert('Invalid Date', 'Please check the date.');
            return;
        }

        const sign = getZodiacSign(date);

        // Haptic feedback
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        // Save date
        await saveUserBirthDate(date);

        navigation.navigate('Main', { sign });
    };

    return (
        <AnimatedBackground>
            <View style={styles.container}>
                <Text style={styles.title}>MyAstroJourney</Text>
                <Text style={styles.subtitle}>Enter your birth date to reveal your sign</Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="DD"
                        placeholderTextColor="#aaa"
                        keyboardType="numeric"
                        maxLength={2}
                        value={day}
                        onChangeText={handleDayChange}
                        returnKeyType="next"
                        blurOnSubmit={false}
                        onSubmitEditing={() => monthRef.current?.focus()}
                    />
                    <TextInput
                        ref={monthRef}
                        style={styles.input}
                        placeholder="MM"
                        placeholderTextColor="#aaa"
                        keyboardType="numeric"
                        maxLength={2}
                        value={month}
                        onChangeText={handleMonthChange}
                        returnKeyType="next"
                        blurOnSubmit={false}
                        onSubmitEditing={() => yearRef.current?.focus()}
                    />
                    <TextInput
                        ref={yearRef}
                        style={styles.input}
                        placeholder="YYYY"
                        placeholderTextColor="#aaa"
                        keyboardType="numeric"
                        maxLength={4}
                        value={year}
                        onChangeText={setYear}
                        returnKeyType="done"
                        onSubmitEditing={handleContinue}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleContinue}>
                    <Text style={styles.buttonText}>Discover</Text>
                </TouchableOpacity>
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
        fontFamily: 'serif', // Or custom font
    },
    subtitle: {
        fontSize: 16,
        color: '#ccc',
        marginBottom: 40,
    },
    inputContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginBottom: 40,
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        color: '#fff',
        fontSize: 18,
        borderRadius: 10,
        padding: 15,
        width: '30%',
        textAlign: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    button: {
        backgroundColor: '#6C63FF',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 25,
        shadowColor: '#6C63FF',
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
