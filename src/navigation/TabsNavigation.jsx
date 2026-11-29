import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import InfoScreen from "../screens/InfoScreen";

import Ionicons from '@react-native-vector-icons/ionicons';

import AllMountainsScreen from "../screens/AllMountainsScreen";
import DetailsScreen from "../screens/DetailsScreen";

export default function TabsNavigation() {
    const Tabs = createBottomTabNavigator()
    return (
        <Tabs.Navigator>
            <Tabs.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => <Ionicons name="walk-outline" color={color} size={size} />
                }}
            />

                <Tabs.Screen
                name="details"
                component={DetailsScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => <Ionicons name="walk-outline" color={color} size={size} />
                }}
            />

            <Tabs.Screen
                name="All Hikes"
                component={AllMountainsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="trail-sign-outline" color={color} size={size} />
                }}
            />

            <Tabs.Screen
                name="Info"
                component={InfoScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="information" color={color} size={size} />
                }}
            />

        </Tabs.Navigator>
    );
}