import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Haptics from 'expo-haptics';

import { DashboardScreen } from '../screens/DashboardScreen';
import { ChartScreen } from '../screens/ChartScreen';
import { CompatibilityScreen } from '../screens/CompatibilityScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator = ({ route }: any) => {
    // Pass params (like sign) from the stack navigator to the tabs if needed.
    // DashboardScreen expects 'sign' in its route.params.
    // We can pass initialParams to the Dashboard tab.
    const { sign } = route.params || {};

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: 'rgba(20, 20, 30, 0.9)', // Solid dark background for now
                    borderTopColor: 'rgba(255,255,255,0.1)',
                    position: 'absolute',
                    bottom: 0,
                    elevation: 0,
                    height: 80, // Taller for better touch target
                    borderTopWidth: 0,
                },
                tabBarActiveTintColor: '#6C63FF',
                tabBarInactiveTintColor: '#888',
                tabBarLabelStyle: {
                    paddingBottom: 5,
                    fontSize: 12,
                }
            }}
            screenListeners={{
                tabPress: () => {
                    Haptics.selectionAsync();
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={DashboardScreen}
                initialParams={{ sign }}
            />
            <Tab.Screen
                name="Chart"
                component={ChartScreen}
            />
            <Tab.Screen
                name="Match"
                component={CompatibilityScreen}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
            />
        </Tab.Navigator>
    );
};
