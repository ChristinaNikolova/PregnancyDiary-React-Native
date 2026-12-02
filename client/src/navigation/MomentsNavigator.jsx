import { createStackNavigator } from "@react-navigation/stack";
import MomentDetailsScreen from "../screens/MomentDetailsScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import MomentsScreen from "../screens/MomentsScreen";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

export default function MomentsNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={ROUTES.MOMENTS} component={MomentsScreen} />
            <Stack.Screen name={ROUTES.MOMENT_FORM} component={MomentFormScreen} />
            <Stack.Screen
                name={ROUTES.MOMENT_DETAILS}
                component={MomentDetailsScreen}
            />
        </Stack.Navigator>
    );
}
