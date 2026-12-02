import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AllMountainsScreen from "../screens/AllMountainsScreen";
import HomeNavigation from "./HomeNavigation";

import Ionicons from "@react-native-vector-icons/ionicons";
import ProfileNavigation from "./ProfileNavigation";

const Tabs = createBottomTabNavigator();

export default function TabsNavigation() {
    return (
        <Tabs.Navigator>
            <Tabs.Screen
                name="HomeTab"
                component={HomeNavigation}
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
                name="AllMountains"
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
                name="ProfileNav"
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