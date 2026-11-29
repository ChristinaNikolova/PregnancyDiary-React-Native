// todo add navigators for profile and diary

import { createStackNavigator } from "@react-navigation/stack";
import UpdateWeekScreen from "../screens/UpdateWeekScreen";
import WeekDetailsScreen from "../screens/WeekDetailsScreen";
import WeeksScreen from "../screens/WeeksScreen";

const Stack = createStackNavigator();

export default function WeeksNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Weeks" component={WeeksScreen} />
            <Stack.Screen name="WeekDetails" component={WeekDetailsScreen} />
            <Stack.Screen name="WeekUpdate" component={UpdateWeekScreen} />
        </Stack.Navigator>
    );
}
