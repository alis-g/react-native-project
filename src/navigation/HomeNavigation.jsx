import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import TabsNavigation from "./TabsNavigation";

const Stack = createStackNavigator()

export default function HomeNavigation() {
    return(
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Tabs" component={TabsNavigation} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}