// todo add navigators for profile and diary

import { createStackNavigator } from "@react-navigation/stack";
import WeeksScreen from "../screens/WeeksScreen";
import WeekDetailsScreen from "../screens/WeekDetailsScreen";
import UpdateWeekScreen from "../screens/UpdateWeekScreen";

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
