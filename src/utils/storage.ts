import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_BIRTH_DATE = 'user_birth_date';

export const saveUserBirthDate = async (date: Date): Promise<void> => {
    try {
        await AsyncStorage.setItem(KEY_BIRTH_DATE, date.toISOString());
    } catch (e) {
        console.error('Failed to save birth date', e);
    }
};

export const getUserBirthDate = async (): Promise<Date | null> => {
    try {
        const value = await AsyncStorage.getItem(KEY_BIRTH_DATE);
        if (value) {
            return new Date(value);
        }
    } catch (e) {
        console.error('Failed to load birth date', e);
    }
    return null;
};

export const clearUserBirthDate = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(KEY_BIRTH_DATE);
    } catch (e) {
        console.error('Failed to clear birth date', e);
    }
};
