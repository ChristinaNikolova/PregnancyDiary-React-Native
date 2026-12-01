import { createStackNavigator } from "@react-navigation/stack";
import BlogScreen from "../screens/BlogScreen";

const Stack = createStackNavigator();

export default function BlogNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Blog" component={BlogScreen} />
        </Stack.Navigator>
    );
}
