import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from './src/screens/Home/HomeScreen';
import GameMap from './src/screens/GameMap/GameMap';
import { RootStackParamList } from './src/Interfaces/Game';
import { TriviaProvider } from './src/Context/TriviaContext'; // 👈 IMPORTANTE
import { SQLiteProvider } from 'expo-sqlite';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (

     <SQLiteProvider
      databaseName="trivia.db"
      assetSource={{ assetId: require("./src/assets/Data/trivia.db") }}
    >
    <TriviaProvider>

    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home">
          {() => (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#000000' }}>
              <HomeScreen />
            </SafeAreaView>
          )}
        </Stack.Screen>
        <Stack.Screen name="Game" component={GameMap} />
        <Stack.Screen name="Settings">
          {() => (
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text>Configuracion en construccion</Text>
            </SafeAreaView>
          )}
        </Stack.Screen>
       
      </Stack.Navigator>
    </NavigationContainer>
          </TriviaProvider>
   </SQLiteProvider>
  );
}
