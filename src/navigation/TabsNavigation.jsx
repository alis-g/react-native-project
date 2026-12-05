import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';

import HomeScreen from '../screens/HomeScreen';
import AllMountainsScreen from '../screens/AllMountainsScreen';
import CreateEditMountainScreen from '../screens/CreateEditMountainScreen';

const Tabs = createBottomTabNavigator();

export default function TabsNavigation() {
    return (
        <Tabs.Navigator>

            <Tabs.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{
                    headerShown: false,
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="AddMountain"
                component={CreateEditMountainScreen}
                options={{
                    headerShown: false,
                    title: 'Add',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="add-circle-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="AllMountains"
                component={AllMountainsScreen}
                options={{
                    headerShown: false,
                    title: 'All Mountains',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="trail-sign-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

        </Tabs.Navigator>
    );
}