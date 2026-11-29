import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import useThemeContext from "../contexts/theme/useThemeContext";
import HomeNavigator from "./HomeNavigator";
import BlogNavigator from "./BlogNavigator";
import DiariesScreen from "../screens/DiariesScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import ProfileScreen from "../screens/ProfileScreen";
import Icon from "../components/shared/Icon";
import { triggerHaptic } from "../utils/native-helpers/haptics";
import { BORDERS, TYPOGRAPHY } from "../theme";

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
            }}
        >
            <Tabs.Screen
                name="HomeTab"
                component={HomeNavigator}
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="home-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="Diaries"
                component={DiariesScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="book-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="AddMoment"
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
                name="BlogTab"
                component={BlogNavigator}
                options={{
                    title: "Blog",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="newspaper-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="Profile"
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
