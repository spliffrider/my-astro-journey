import React, { useRef, useMemo, useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { MagicCard } from '../components/MagicCard';
import { ScrollView, RefreshControl } from 'react-native';
import { StarDustSystem, StarDustSystemRef } from '../components/StarDustSystem';
import { getSignDates } from '../utils/zodiac';
import { getDailyHoroscope } from '../services/HoroscopeService';
import { getUserBirthDate } from '../utils/storage';
import { BirthSkyMap } from '../components/BirthSkyMap';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigation/types';

type Props = BottomTabScreenProps<TabParamList, 'Home'>;

export const DashboardScreen = ({ route }: Props) => {
    // If we are in Tabs, the params might be merged or direct. 
    // initialParams={{ sign }} in TabNavigator ensures route.params.sign exists.
    const { sign } = route.params;
    const starDustRef = useRef<StarDustSystemRef>(null);
    const [birthDate, setBirthDate] = useState<Date | null>(null);

    useEffect(() => {
        const loadDate = async () => {
            const date = await getUserBirthDate();
            setBirthDate(date);
        };
        loadDate();
    }, []);

    const horoscope = useMemo(() => getDailyHoroscope(sign), [sign]);

    const handleTouch = (x: number, y: number) => {
        starDustRef.current?.spawn(x, y);
    };

    return (
        <AnimatedBackground>
            <StarDustSystem ref={starDustRef} />
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>Your Horoscope</Text>
                </View>
                <Text style={styles.subHeader}>{sign} • {getSignDates(sign)}</Text>

                {birthDate && <BirthSkyMap date={birthDate} />}

                <View style={styles.cardWrapper}>
                    <MagicCard
                        title={horoscope.sign}
                        content={horoscope.prediction}
                        onTouch={handleTouch}
                    />
                </View>
                <Text style={styles.hint}>Lucky Number: {horoscope.luckyNumber}</Text>
            </ScrollView>
        </AnimatedBackground>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        paddingTop: 60,
        paddingHorizontal: 20,
        alignItems: 'center',
        paddingBottom: 40,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 5,
        width: '100%',
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
    subHeader: {
        fontSize: 16,
        color: '#aaa',
        marginBottom: 40,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    cardWrapper: {
        flex: 1,
        justifyContent: 'center',
        zIndex: 10,
    },
    hint: {
        color: '#666',
        marginBottom: 30,
        fontSize: 16,
        fontWeight: 'bold',
    }
});
