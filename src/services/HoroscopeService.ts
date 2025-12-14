export interface Horoscope {
    sign: string;
    date: string;
    prediction: string;
    color: string;
    luckyNumber: number;
}

const PREDICTIONS = [
    "Today brings a wave of creative energy. Trust your instincts and let your imagination roam free.",
    "A surprise encounter could lead to an interesting opportunity. Keep an open mind and a welcoming heart.",
    "Focus on your personal goals today. The stars support your ambition and drive for success.",
    "It's a good day for reflection. Take some time to connect with your inner self and find balance.",
    "Your social circle is highlighted today. Reach out to friends and share your joy with others.",
    "Patience is key today. Good things are coming, but they require a steady hand and a calm mind.",
    "Adventure awaits! Step out of your comfort zone and explore something new and exciting.",
    "Your hard work is about to pay off. Stay dedicated and watch as your efforts bear fruit.",
    "Harmony is your theme today. Seek peace in your relationships and beauty in your surroundings.",
    "A flash of insight will solve a lingering problem. Trust your intellect and act on your ideas.",
    "Emotional depth is accessible today. Don't be afraid to explore your feelings and share them.",
    "Vitality and strength are with you. use this energy to tackle challenges and support those around you."
];

export const getDailyHoroscope = (sign: string): Horoscope => {
    // Simple deterministic hash based on date and sign to get a consistent daily message
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    const seed = sign.length + today.getDate() + today.getMonth(); // Simple seed
    const predictionIndex = seed % PREDICTIONS.length;

    return {
        sign,
        date: dateStr,
        prediction: PREDICTIONS[predictionIndex],
        color: '#6C63FF', // Static for now, could be dynamic
        luckyNumber: (seed * 7) % 99 + 1
    };
};
