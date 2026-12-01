import { createStackNavigator } from "@react-navigation/stack";
import ArticleDetailsHeader from "../components/blog/ArticleDetailsHeader";
import useAuthContext from "../contexts/auth/useAuthContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import ArticleDetailsScreen from "../screens/ArticleDetailsScreen";
import BabyFormScreen from "../screens/BabyFormScreen";
import BabyScreen from "../screens/BabyScreen";
import DiaryFormScreen from "../screens/DiaryFormScreen";
import UpdateProfileScreen from "../screens/UpdateProfileScreen";
import { SPACING, TYPOGRAPHY } from "../theme";
import AuthNavigator from "./AuthNavigator";
import MomentsNavigator from "./MomentsNavigator";
import TabsNavigator from "./TabsNavigator";
import WeeksNavigator from "./WeeksNavigator";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

// todo header false here
export default function RootNavigator() {
    const { theme } = useThemeContext();
    const { isAuthenticated, isLoaded } = useAuthContext();

    if (!isLoaded) {
        return null;
    }

    return (
        <Stack.Navigator
            screenOptions={{
                headerTitleStyle: {
                    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
                    fontSize: TYPOGRAPHY.fontSize.xxl,
                    color: theme.colors.text,
                },
                headerShown: false,
            }}
        >
            {!isAuthenticated ? (
                <Stack.Screen name={ROUTES.AUTH_NAVIGATOR} component={AuthNavigator} />
            ) : (
                <>
                    <Stack.Screen
                        name={ROUTES.MAIN_NAVIGATOR}
                        component={TabsNavigator}
                    />
                    <Stack.Screen
                        name={ROUTES.WEEKS_NAVIGATOR}
                        component={WeeksNavigator}
                    />
                    <Stack.Screen
                        name={ROUTES.MOMENTS_NAVIGATOR}
                        component={MomentsNavigator}
                    />
                    <Stack.Screen name={ROUTES.DIARY_FORM} component={DiaryFormScreen} />
                    <Stack.Screen
                        name={ROUTES.UPDATE_PROFILE}
                        component={UpdateProfileScreen}
                    />
                    <Stack.Screen name={ROUTES.BABY} component={BabyScreen} />
                    <Stack.Screen name={ROUTES.BABY_FORM} component={BabyFormScreen} />
                    <Stack.Screen
                        name={ROUTES.ARTICLE_DETAILS}
                        component={ArticleDetailsScreen}
                        options={{
                            headerTintColor: theme.colors.text,
                            headerTitle: "",
                            headerStyle: {
                                backgroundColor: theme.colors.background,
                                height: 120,
                            },
                            headerBackTitle: false,
                            headerLeftContainerStyle: {
                                paddingLeft: SPACING.lg,
                            },
                            headerRightContainerStyle: {
                                paddingRight: SPACING.lg,
                            },
                            headerRight: () => <ArticleDetailsHeader />,
                        }}
                    />
                </>
            )}
        </Stack.Navigator>
    );
}
