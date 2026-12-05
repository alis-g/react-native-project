import { createStackNavigator } from '@react-navigation/stack';

import InfoScreen from '../screens/InfoScreen';
import MyMountainsScreen from '../screens/MyMountainsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MyFavoritesScreen from '../screens/MyFavoritesScreen';

const Stack = createStackNavigator();

export default function ProfileNavigation() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            <Stack.Screen
                name="ProfileHome"
                component={ProfileScreen}
            />

            <Stack.Screen
                name="MyFavorites"
                component={MyFavoritesScreen}
            />

            <Stack.Screen
                name="MyMountains"
                component={MyMountainsScreen}
            />

            <Stack.Screen
                name="Info"
                component={InfoScreen}
            />

        </Stack.Navigator>
    );
}