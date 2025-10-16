import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import ContactScreen from '../screens/ContactScreen';
import AboutScreen from '../screens/AboutScreen';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
      <Tab.Screen name="Contact" component={ContactScreen} options={{ title: "Contacto" }} />
      <Tab.Screen name="About" component={AboutScreen} options={{ title: "Acerca de" }} />
    </Tab.Navigator>
  );
}