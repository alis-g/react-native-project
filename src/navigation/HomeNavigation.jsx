import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import TabsNavigation from "./TabsNavigation";
import AllMountainsScreen from "../screens/AllMountainsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CreateEditMountainScreen from "../screens/CreateEditMountainScreen";

const Stack = createStackNavigator()

export default function HomeNavigation() {
    return(
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen}/>
            <Stack.Screen name="AddMountain" component={CreateEditMountainScreen} />
        </Stack.Navigator>
    )
}