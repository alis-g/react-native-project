import { createStackNavigator } from "@react-navigation/stack";
import TabsNavigation from "./TabsNavigation";
import AuthNavigation from "./AuthNavigation";
import useAuth from "../contexts/auth-context/useAuth";

const Stack = createStackNavigator();

export default function RootNavigator() {
    const { isAuthenticated } = useAuth();

    return (
        <Stack.Navigator>
            {isAuthenticated ? (
                <Stack.Screen
                    name="Main"
                    component={TabsNavigation}
                    options={{ headerShown: false }}
                />
            ) : (
                <Stack.Screen
                    name="Auth"
                    component={AuthNavigation}
                    options={{ headerShown: false }}
                />
            )}
        </Stack.Navigator>
    );
}