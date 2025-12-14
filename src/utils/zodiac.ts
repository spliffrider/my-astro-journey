export type ZodiacSign =
    | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer'
    | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio'
    | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export const getZodiacSign = (date: Date): ZodiacSign => {
    const day = date.getDate();
    const month = date.getMonth() + 1; // 1-12

    if ((month == 1 && day <= 19) || (month == 12 && day >= 22)) return 'Capricorn';
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return 'Aquarius';
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return 'Pisces';
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return 'Aries';
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return 'Taurus';
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return 'Gemini';
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return 'Cancer';
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return 'Leo';
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return 'Virgo';
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return 'Libra';
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return 'Scorpio';
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return 'Sagittarius';

    return 'Capricorn'; // Fallback
};

export const getSignDates = (sign: ZodiacSign): string => {
    const dates: Record<ZodiacSign, string> = {
        'Aries': 'Mar 21 - Apr 19',
        'Taurus': 'Apr 20 - May 20',
        'Gemini': 'May 21 - Jun 20',
        'Cancer': 'Jun 21 - Jul 22',
        'Leo': 'Jul 23 - Aug 22',
        'Virgo': 'Aug 23 - Sep 22',
        'Libra': 'Sep 23 - Oct 22',
        'Scorpio': 'Oct 23 - Nov 21',
        'Sagittarius': 'Nov 22 - Dec 21',
        'Capricorn': 'Dec 22 - Jan 19',
        'Aquarius': 'Jan 20 - Feb 18',
        'Pisces': 'Feb 19 - Mar 20',
    };
    return dates[sign];
};
