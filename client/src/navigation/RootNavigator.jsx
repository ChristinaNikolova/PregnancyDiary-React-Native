import { createStackNavigator } from "@react-navigation/stack";
import TabsNavigator from "./TabsNavigator";
import AuthNavigator from "./AuthNavigator";
import WeeksNavigator from "./WeeksNavigator";
import ArticleDetailsScreen from "../screens/ArticleDetailsScreen";
import DiaryFormScreen from "../screens/DiaryFormScreen";
import MomentsScreen from "../screens/MomentsScreen";
import MomentFormScreen from "../screens/MomentFormScreen";
import BabyScreen from "../screens/BabyScreen";
import BabyFormScreen from "../screens/BabyFormScreen";
import UpdateProfileScreen from "../screens/UpdateProfileScreen";
import ArticleDetailsHeader from "../components/blog/ArticleDetailsHeader";
import useAuthContext from "../contexts/auth/useAuthContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../theme";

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
