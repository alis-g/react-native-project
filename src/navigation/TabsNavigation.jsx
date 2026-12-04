import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AllMountainsScreen from "../screens/AllMountainsScreen";
import HomeScreen from "../screens/HomeScreen";

import Ionicons from "@react-native-vector-icons/ionicons";
import ProfileNavigation from "./ProfileNavigation";

const Tabs = createBottomTabNavigator();

export default function TabsNavigation() {
    return (
        <Tabs.Navigator>

            <Tabs.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="walk-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="All Mountains"
                component={AllMountainsScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="trail-sign-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="Profile"
                component={ProfileNavigation}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

        </Tabs.Navigator>
    );
}