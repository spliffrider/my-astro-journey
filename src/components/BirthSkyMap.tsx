import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Line, G, Text as SvgText, Path, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, withDelay, Easing } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { getPlanetaryPositions, PlanetPosition } from '../utils/birthChart';

const { width } = Dimensions.get('window');
const SIZE = width * 0.85;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 20;

interface BirthSkyMapProps {
    date: Date;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const PLANET_COLORS: Record<string, string> = {
    Sun: '#FFD700',
    Moon: '#E0E0E0',
    Mercury: '#B0C4DE',
    Venus: '#FF69B4',
    Mars: '#FF4500',
    Jupiter: '#FFA500',
    Saturn: '#F4A460',
};

export const BirthSkyMap: React.FC<BirthSkyMapProps> = ({ date }) => {
    const positions = useMemo(() => getPlanetaryPositions(date), [date]);
    const progress = useSharedValue(0);
    const [activePlanet, setActivePlanet] = useState<PlanetPosition | null>(null);

    useEffect(() => {
        progress.value = 0;
        progress.value = withTiming(1, {
            duration: 2000,
            easing: Easing.out(Easing.exp),
        });
    }, [date]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: 2 * Math.PI * RADIUS * (1 - progress.value),
    }));

    const renderZodiacSegments = () => {
        const segments = [];
        for (let i = 0; i < 12; i++) {
            const angle = (i * 30 - 90) * (Math.PI / 180); // Start at 12 o'clock
            const x1 = CENTER + (RADIUS - 15) * Math.cos(angle);
            const y1 = CENTER + (RADIUS - 15) * Math.sin(angle);
            const x2 = CENTER + RADIUS * Math.cos(angle);
            const y2 = CENTER + RADIUS * Math.sin(angle);

            segments.push(
                <Line
                    key={`seg-${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="1.5"
                />
            );
        }
        return segments;
    };

    const renderPlanets = () => {
        return positions.map((planet, index) => {
            // Adjust angle: 0 degrees in astro is usually "East" (ascending). 
            // In SVG, 0 is 3 o'clock. 
            // Let's assume standard astro wheel: Aries at 9 o'clock (180deg) progressing counter-clockwise.
            // Simplified here: mapping angle directly to circle geometry.

            const angleRad = (planet.angle - 90) * (Math.PI / 180); // -90 to align 0 with top? Or standard math.
            const starRadius = RADIUS * 0.7 + (index % 3) * 12; // Stagger radii to minimize overlap

            const x = CENTER + starRadius * Math.cos(angleRad);
            const y = CENTER + starRadius * Math.sin(angleRad);

            const isActive = activePlanet?.name === planet.name;
            const color = PLANET_COLORS[planet.name] || '#FFF';

            return (
                <G
                    key={planet.name}
                    x={x}
                    y={y}
                    onPressIn={() => setActivePlanet(planet)}
                    onPressOut={() => setActivePlanet(null)}
                    // For web hover support if using react-native-web
                    onMouseEnter={() => setActivePlanet(planet)}
                    onMouseLeave={() => setActivePlanet(null)}
                >
                    {/* Hit area */}
                    <Circle r="20" fill="transparent" />

                    {/* Glow effect if active */}
                    {isActive && <Circle r="18" fill={color} opacity={0.3} />}

                    {/* Planet Circle */}
                    <Circle
                        r={isActive ? "14" : "12"}
                        fill="rgba(20,20,30,0.8)"
                        stroke={color}
                        strokeWidth={isActive ? 2 : 1}
                    />

                    {/* Symbol */}
                    <SvgText
                        fill={color}
                        fontSize={isActive ? "18" : "14"}
                        fontWeight="bold"
                        textAnchor="middle"
                        alignmentBaseline="middle"
                        x="0"
                        y="1"
                    >
                        {planet.symbol}
                    </SvgText>
                </G>
            );
        });
    };

    return (
        <View style={styles.container}>
            <BlurView intensity={30} tint="dark" style={styles.glassContainer}>
                <View style={styles.header}>
                    <Text style={styles.title}>Planetary Alignment</Text>
                    <Text style={styles.subtitle}>{date.toLocaleDateString()}</Text>
                </View>

                <View style={styles.mapContainer}>
                    <Svg width={SIZE} height={SIZE}>
                        <Defs>
                            <RadialGradient id="grad" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%" gradientUnits="userSpaceOnUse">
                                <Stop offset="0%" stopColor="#1a1a2e" stopOpacity="1" />
                                <Stop offset="100%" stopColor="#000" stopOpacity="0" />
                            </RadialGradient>
                        </Defs>

                        {/* Background Gradient */}
                        <Circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#grad)" opacity={0.5} />

                        {/* Outer Ring */}
                        <Circle cx={CENTER} cy={CENTER} r={RADIUS} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
                        <Circle cx={CENTER} cy={CENTER} r={RADIUS * 0.4} stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="5, 5" />

                        {/* Zodiac Markers */}
                        {renderZodiacSegments()}

                        {/* Animated Progression Ring */}
                        <AnimatedCircle
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            stroke="#6C63FF"
                            strokeWidth="3"
                            strokeDasharray={2 * Math.PI * RADIUS}
                            animatedProps={animatedProps}
                            strokeLinecap="round"
                            fill="transparent"
                            rotation="-90"
                            origin={`${CENTER}, ${CENTER}`}
                            opacity={0.8}
                        />

                        {/* Central Info Display (Tooltip) */}
                        {activePlanet ? (
                            <G x={CENTER} y={CENTER}>
                                <Circle r={RADIUS * 0.35} fill="rgba(0,0,0,0.8)" opacity={0.9} />
                                <SvgText
                                    fill={PLANET_COLORS[activePlanet.name]}
                                    fontSize="24"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    y="-10"
                                >
                                    {activePlanet.name}
                                </SvgText>
                                <SvgText
                                    fill="#fff"
                                    fontSize="16"
                                    textAnchor="middle"
                                    y="15"
                                    opacity={0.8}
                                >
                                    in {activePlanet.sign}
                                </SvgText>
                            </G>
                        ) : (
                            <Circle cx={CENTER} cy={CENTER} r="4" fill="#6C63FF" opacity={0.6} />
                        )}

                        {/* Planets */}
                        {renderPlanets()}
                    </Svg>
                </View>

                <View style={styles.hintContainer}>
                    <Text style={styles.hintText}>Tap/Hover icons for details</Text>
                </View>

            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        alignItems: 'center',
        width: '100%',
    },
    glassContainer: {
        width: '100%',
        borderRadius: 24,
        overflow: 'hidden',
        padding: 24,
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        backgroundColor: 'rgba(20, 20, 40, 0.4)',
    },
    header: {
        marginBottom: 20,
        alignItems: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: 0.5,
        textShadowColor: 'rgba(108, 99, 255, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 14,
        marginTop: 4,
        fontVariant: ['tabular-nums'],
    },
    mapContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    hintContainer: {
        marginTop: 15,
        alignItems: 'center',
    },
    hintText: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 12,
        fontStyle: 'italic',
    }
});
