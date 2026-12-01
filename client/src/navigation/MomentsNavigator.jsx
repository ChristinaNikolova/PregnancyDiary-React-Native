import { createStackNavigator } from "@react-navigation/stack";
import MomentDetailsScreen from "../screens/MomentDetailsScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import MomentsScreen from "../screens/MomentsScreen";

const Stack = createStackNavigator();

export default function MomentsNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Moments" component={MomentsScreen} />
            <Stack.Screen name="MomentForm" component={MomentFormScreen} />
            <Stack.Screen name="MomentDetails" component={MomentDetailsScreen} />
        </Stack.Navigator>
    );
}
