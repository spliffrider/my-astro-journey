/**
 * Simplified astronomical calculations for the dashboard sky map.
 * Note: These are approximate positions for visualization purposes,
 * not for high-precision astronomical navigation.
 */

import { ZodiacSign } from './zodiac';

export type PlanetName = 'Sun' | 'Moon' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn';

export interface PlanetPosition {
    name: PlanetName;
    symbol: string;
    sign: ZodiacSign;
    angle: number; // 0-360 degrees, where 0 is start of Aries
}

// Planet orbital data (simplified)
// Longitude of perihelion (w), Mean longitude (L), semi-major axis (a), eccentricity (e)
// All angles in degrees
const PLANETS_DATA: Record<string, { N: number; i: number; w: number; a: number; e: number; M0: number; n: number }> = {
    Mercury: { N: 48.331, i: 7.005, w: 29.124, a: 0.3871, e: 0.2056, M0: 168.656, n: 4.0923344368 },
    Venus: { N: 76.680, i: 3.394, w: 54.884, a: 0.7233, e: 0.0067, M0: 48.005, n: 1.6021302244 },
    Mars: { N: 49.558, i: 1.850, w: 286.502, a: 1.5237, e: 0.0934, M0: 18.602, n: 0.5240207766 },
    Jupiter: { N: 100.464, i: 1.303, w: 273.867, a: 5.2026, e: 0.0489, M0: 19.895, n: 0.0830853001 },
    Saturn: { N: 113.665, i: 2.485, w: 339.392, a: 9.5549, e: 0.0565, M0: 316.967, n: 0.0334442282 },
};

const ZODIAC_SIGNS: ZodiacSign[] = [
    'Aries', 'Taurus', 'Gemini', 'Cancer',
    'Leo', 'Virgo', 'Libra', 'Scorpio',
    'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

/**
 * Normalizes an angle to 0-360 range
 */
const normalizeAngle = (angle: number): number => {
    let a = angle % 360;
    if (a < 0) a += 360;
    return a;
};

/**
 * simplified calculation of Sun's geocentric ecliptic longitude
 */
const getSunLongitude = (d: number): number => {
    const w = 282.9404 + 4.70935e-5 * d;
    const e = 0.016709 - 1.151e-9 * d;
    const M = 356.0470 + 0.9856002585 * d;

    const L = w + M;
    const oblecl = 23.4393 - 3.563e-7 * d;

    const E = M + (180 / Math.PI) * e * Math.sin(M * (Math.PI / 180)) * (1 + e * Math.cos(M * (Math.PI / 180)));

    const x = Math.cos(E * (Math.PI / 180)) - e;
    const y = Math.sin(E * (Math.PI / 180)) * Math.sqrt(1 - e * e);

    const r = Math.sqrt(x * x + y * y);
    const v = Math.atan2(y, x) * (180 / Math.PI);

    const lon = v + w;
    return normalizeAngle(lon);
};

/**
 * Very simplified Moon calculation
 */
const getMoonLongitude = (d: number): number => {
    const L = 218.316 + 13.176396 * d;
    const M = 134.963 + 13.064993 * d;
    const F = 93.272 + 13.229350 * d;

    const l = L + 6.289 * Math.sin(M * (Math.PI / 180));
    return normalizeAngle(l);
};

/**
 * Helper to get planetary positions for a specific date
 */
export const getPlanetaryPositions = (date: Date): PlanetPosition[] => {
    // Days since J2000.0
    const d = (date.getTime() - new Date('2000-01-01T12:00:00Z').getTime()) / 86400000;

    const positions: PlanetPosition[] = [];

    // Sun
    const sunLon = getSunLongitude(d);
    positions.push({
        name: 'Sun',
        symbol: '☉',
        sign: ZODIAC_SIGNS[Math.floor(sunLon / 30)],
        angle: sunLon
    });

    // Moon
    const moonLon = getMoonLongitude(d);
    positions.push({
        name: 'Moon',
        symbol: '☽',
        sign: ZODIAC_SIGNS[Math.floor(moonLon / 30)],
        angle: moonLon
    });

    // Planets
    Object.keys(PLANETS_DATA).forEach((planetName) => {
        const data = PLANETS_DATA[planetName];
        // Mean anomaly
        const M = data.M0 + data.n * d;
        // Equation of Center (simplified)
        const E = M + (180 / Math.PI) * data.e * Math.sin(M * (Math.PI / 180)) * (1 + data.e * Math.cos(M * (Math.PI / 180)));

        // True anomaly
        // const v = 2 * Math.atan(Math.sqrt((1 + data.e) / (1 - data.e)) * Math.tan(0.5 * E * (Math.PI / 180))) * (180 / Math.PI);
        // Simplified heliocentric longitude
        // const l_helio = normalizeAngle(v + data.w);

        // Very approximate geocentric longitude relative to sun (needs complex translation, simplifying to mean longitude for visual)
        const l_approx = normalizeAngle(M + data.w);

        positions.push({
            name: planetName as PlanetName,
            symbol: getPlanetSymbol(planetName),
            sign: ZODIAC_SIGNS[Math.floor(l_approx / 30)],
            angle: l_approx
        });
    });

    return positions;
};

const getPlanetSymbol = (name: string): string => {
    switch (name) {
        case 'Mercury': return '☿';
        case 'Venus': return '♀';
        case 'Mars': return '♂';
        case 'Jupiter': return '♃';
        case 'Saturn': return '♄';
        default: return '';
    }
};
