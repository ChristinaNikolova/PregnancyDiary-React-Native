import { createStackNavigator } from "@react-navigation/stack";
import useThemeContext from "../contexts/theme/useThemeContext";
import BlogScreen from "../screens/BlogScreen";
import { TYPOGRAPHY } from "../theme";

const Stack = createStackNavigator();

export default function BlogNavigator() {
    const { theme } = useThemeContext();

    return (
        <Stack.Navigator
            screenOptions={{
                headerTitleAlign: "left",
                headerTitleStyle: {
                    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
                    fontSize: TYPOGRAPHY.fontSize.xxl,
                    color: theme.colors.text,
                },
            }}
        >
            <Stack.Screen
                name="Blog"
                component={BlogScreen}
                options={{
                    title: "Blog",
                    headerStyle: {
                        backgroundColor: theme.colors.background,
                        borderBottomWidth: 0,
                        elevation: 0,
                        shadowOpacity: 0,
                    },
                    headerTitleStyle: {
                        fontSize: TYPOGRAPHY.fontSize.xxl,
                        color: theme.colors.text,
                    },
                }}
            />
        </Stack.Navigator>
    );
}
