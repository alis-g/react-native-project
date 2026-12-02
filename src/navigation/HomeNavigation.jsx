import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import CreateEditMountainScreen from "../screens/CreateEditMountainScreen";

const Stack = createStackNavigator()

export default function HomeNavigation() {
    return(
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="AddMountain" component={CreateEditMountainScreen} />
            
        </Stack.Navigator>
    )
}