import { ZodiacSign } from '../utils/zodiac';

export type RootStackParamList = {
    Onboarding: undefined;
    Main: { sign: ZodiacSign };
};

export type TabParamList = {
    Home: { sign: ZodiacSign };
    Chart: undefined;
    Match: undefined;
    Profile: undefined;
};
