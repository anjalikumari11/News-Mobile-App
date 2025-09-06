import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './src/HomeScreen';
import CategoryScreen from './src/CategoryScreen';
import DetailPage from './src/DetailPage';

function App() {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
       <Stack.Navigator>
        <Stack.Screen name="NewsApp" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailPage} />
        <Stack.Screen name="Category" component={CategoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
