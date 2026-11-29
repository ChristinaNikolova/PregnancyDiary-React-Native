import { createStackNavigator } from "@react-navigation/stack";
import ArticleDetailsHeader from "../components/blog/ArticleDetailsHeader";
import useAuthContext from "../contexts/auth/useAuthContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import ArticleDetailsScreen from "../screens/ArticleDetailsScreen";
import BabyFormScreen from "../screens/BabyFormScreen";
import BabyScreen from "../screens/BabyScreen";
import DiaryFormScreen from "../screens/DiaryFormScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import MomentsScreen from "../screens/MomentsScreen";
import UpdateProfileScreen from "../screens/UpdateProfileScreen";
import { SPACING, TYPOGRAPHY } from "../theme";
import AuthNavigator from "./AuthNavigator";
import TabsNavigator from "./TabsNavigator";
import WeeksNavigator from "./WeeksNavigator";

const Stack = createStackNavigator();

// TODO reuse Routes contanst
// todo server diesre....
// todo extract navigators for baby, week, moments, diary?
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
            }}
        >
            {!isAuthenticated ? (
                <Stack.Screen
                    name="AuthNavigator"
                    component={AuthNavigator}
                    options={{
                        headerShown: false,
                    }}
                />
            ) : (
                <>
                    <Stack.Screen
                        name="MainNavigator"
                        component={TabsNavigator}
                        options={{ headerShown: false }}
                    />
                    <Stack.Screen
                        name="WeeksNavigator"
                        component={WeeksNavigator}
                        options={{ headerShown: false }}
                    />
                    <Stack.Screen name="DiaryForm" component={DiaryFormScreen} />
                    <Stack.Screen name="Moments" component={MomentsScreen} />
                    <Stack.Screen name="MomentForm" component={MomentFormScreen} />
                    <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} />
                    <Stack.Screen name="Baby" component={BabyScreen} />
                    <Stack.Screen
                        name="BabyForm"
                        component={BabyFormScreen}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="ArticleDetails"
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
