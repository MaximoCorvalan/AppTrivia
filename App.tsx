import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from './src/screens/Home/HomeScreen';
import GameMap from'../TriviaPeronista/src/screens/GameMap/GameMap'
import { RootStackParamList } from './src/Interfaces/Game'; // tu tipo

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home">
          {() => (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#b6a2a2' }}>
              <HomeScreen />
            </SafeAreaView>
          )}
        </Stack.Screen>
        <Stack.Screen name="Game" component={GameMap} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
