import { createStackNavigator } from "@react-navigation/stack";
import UpdateWeekScreen from "../screens/UpdateWeekScreen";
import WeekDetailsScreen from "../screens/WeekDetailsScreen";
import WeeksScreen from "../screens/WeeksScreen";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

export default function WeeksNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name={ROUTES.WEEKS} component={WeeksScreen} />
            <Stack.Screen name={ROUTES.WEEK_DETAILS} component={WeekDetailsScreen} />
            <Stack.Screen
                name={ROUTES.WEEK_UPDATE}
                component={UpdateWeekScreen}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}
