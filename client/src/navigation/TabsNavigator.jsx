import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "../components/shared/Icon";
import useThemeContext from "../contexts/theme/useThemeContext";
import DiariesScreen from "../screens/DiariesScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { BORDERS, TYPOGRAPHY } from "../theme";
import { triggerHaptic } from "../utils/native-helpers/haptics";
import BlogNavigator from "./BlogNavigator";
import HomeNavigator from "./HomeNavigator";
import { ROUTES } from "./routes";

const Tabs = createBottomTabNavigator();

export default function TabsNavigator() {
    const { theme } = useThemeContext();

    return (
        <Tabs.Navigator
            screenListeners={{
                tabPress: () => triggerHaptic(),
            }}
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: theme.colors.surface,
                },
                headerTitleStyle: {
                    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
                    fontSize: TYPOGRAPHY.fontSize.xxl,
                    color: theme.colors.text,
                },
                headerShown: false,
            }}
        >
            <Tabs.Screen
                name={ROUTES.HOME_TAB}
                component={HomeNavigator}
                options={{
                    title: ROUTES.HOME,
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="home-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name={ROUTES.DIARIES}
                component={DiariesScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="book-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name={ROUTES.ADD_MOMENT}
                component={MomentFormScreen}
                options={{
                    tabBarLabel: () => null,
                    tabBarIconStyle: {
                        backgroundColor: theme.colors.secondary,
                        width: 40,
                        height: 40,
                        borderRadius: BORDERS.radius.xxl,
                        justifyContent: "center",
                        alignItems: "center",
                    },
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="add-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name={ROUTES.BLOG_TAB}
                component={BlogNavigator}
                options={{
                    title: ROUTES.BLOG,
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="newspaper-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name={ROUTES.PROFILE}
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="person-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tabs.Navigator>
    );
}
