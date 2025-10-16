import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from '../screens/HomeScreen';
import ContactScreen from '../screens/ContactScreen';
import AboutScreen from '../screens/AboutScreen';

const Drawer = createDrawerNavigator();

export default function AppDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
      <Drawer.Screen name="Contact" component={ContactScreen} options={{ title: "Contacto" }} />
      <Drawer.Screen name="About" component={AboutScreen} options={{ title: "Acerca de" }} />
    </Drawer.Navigator>
  );
}