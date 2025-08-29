import React from 'react';
import {useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './components/screens/HomeScreen';
import SecondScreen from './components/screens/SecondScreen';
import ThirdScreen from './components/screens/ThirdScreen';
//import * as Notifications from 'expo-notifications';
const Tab = createBottomTabNavigator();

const App = () => {
  // useEffect(() => {
  //   const setupNotifications = async () => {
  //     // Request notification permissions
  //     const { status } = await Notifications.requestPermissionsAsync();
  //     if (status !== 'granted') {
  //       console.error('Notification permissions not granted');
  //     }
  //   };
  //   setupNotifications();
  // }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="HomeScreen" component={HomeScreen} />
        <Tab.Screen name="SecondScreen" component={SecondScreen} />
        <Tab.Screen name="ThirdScreen" component={ThirdScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;