import { createStackNavigator } from "@react-navigation/stack";
import LoginRegisterScreen from "../screens/LoginRegisterScreen";

const Stack = createStackNavigator()

export default function AuthNavigation() {
    return(
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name='LoginRegister' component={LoginRegisterScreen}/>
        </Stack.Navigator>
     );
}