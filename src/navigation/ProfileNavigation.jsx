import { createStackNavigator } from "@react-navigation/stack";
import InfoScreen from "../screens/InfoScreen";
import MyMountainsScreen from "../screens/MyMountainsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import MyFavoritesScreen from "../screens/MyFavoritesScreen";
import MountainDetailsScreen from "../screens/DetailsScreen";

const Stack = createStackNavigator()

export default function ProfileNavigation() {
    return(
        <Stack.Navigator>
            <Stack.Screen name="Profile" component={ProfileScreen} options={{headerShown: false}}/>
            <Stack.Screen name="MyFavorites" component={MyFavoritesScreen} options={{headerShown: false}} />
            <Stack.Screen name="MyMountains" component={MyMountainsScreen} options={{headerShown: false}}/>
            <Stack.Screen name="MountainDetails" component={MountainDetailsScreen} options={{headerShown: false}} />
            <Stack.Screen name="Info" component={InfoScreen} options={{headerShown: false}} />
        </Stack.Navigator>
     );
}