import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import Screens
import HomeScreen from './screens/HomeScreen';
import ClientsScreen from './screens/ClientsScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import ProgramsScreen from './screens/ProgramsScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';

// Import Theme
import { COLORS } from './constants/theme';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={COLORS.background} />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: COLORS.accent,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarStyle: {
              backgroundColor: COLORS.card,
              borderTopColor: '#334155',
              paddingBottom: 5,
              paddingTop: 5,
              height: 60,
            },
            headerStyle: {
              backgroundColor: COLORS.card,
            },
            headerTintColor: COLORS.text,
            headerTitleStyle: {
              fontWeight: '700',
            },
          }}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Text style={{color, fontSize: size}}>🏠</Text>,
              headerTitle: 'GymTrainer Pro',
            }} 
          />
          <Tab.Screen 
            name="Clients" 
            component={ClientsScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Text style={{color, fontSize: size}}>👥</Text>,
            }} 
          />
          <Tab.Screen 
            name="Schedule" 
            component={ScheduleScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Text style={{color, fontSize: size}}>📅</Text>,
            }} 
          />
          <Tab.Screen 
            name="Programs" 
            component={ProgramsScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Text style={{color, fontSize: size}}>📋</Text>,
            }} 
          />
          <Tab.Screen 
            name="Analytics" 
            component={AnalyticsScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Text style={{color, fontSize: size}}>📊</Text>,
            }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
