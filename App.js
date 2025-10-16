import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// navegacion
import { NavigationContainer } from '@react-navigation/native';
import AppTabs from './navigation/AppTabs';

export default function App() {
  return (
    <NavigationContainer>
      <AppTabs />
    </NavigationContainer>
  );
}