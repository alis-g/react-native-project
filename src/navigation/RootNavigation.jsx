import { createStackNavigator } from '@react-navigation/stack';

import TabsNavigation from './TabsNavigation';
import AuthNavigation from './AuthNavigation';
import ProfileNavigation from './ProfileNavigation';

import useAuth from '../contexts/auth-context/useAuth';

import MountainDetailsScreen from '../screens/DetailsScreen';
import CreateEditMountainScreen from '../screens/CreateEditMountainScreen';

const Stack = createStackNavigator();

export default function RootNavigator() {
    const { isAuthenticated } = useAuth();

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isAuthenticated ? (
                <>
                    <Stack.Screen
                        name="Main"
                        component={TabsNavigation}
                    />

                    <Stack.Screen
                        name="Profile"
                        component={ProfileNavigation}
                    />

                    <Stack.Screen
                        name="Details"
                        component={MountainDetailsScreen}
                    />

                    <Stack.Screen
                        name="EditMountain"
                        component={CreateEditMountainScreen}
                    />
                </>
            ) : (
                <Stack.Screen
                    name="Auth"
                    component={AuthNavigation}
                />
            )}
        </Stack.Navigator>
    );
}