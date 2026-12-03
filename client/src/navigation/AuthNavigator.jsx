import AsyncStorage from "@react-native-async-storage/async-storage";
import { createStackNavigator } from "@react-navigation/stack";
import { useEffect, useState } from "react";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import WelcomeScreen from "../screens/WelcomeScreen";
import { asyncStorageKeys } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

export default function AuthNavigator() {
    const [hasSeenWelcome, setHasSeenWelcome] = useState(null);

    useEffect(() => {
        async function checkWelcome() {
            try {
                const value = await AsyncStorage.getItem(asyncStorageKeys.WELCOME);
                setHasSeenWelcome(value === "true");
            } catch (error) {
                logError(error);
                setHasSeenWelcome(false);
            }
        }

        checkWelcome();
    }, []);

    if (hasSeenWelcome === null) {
        return null;
    }

    return (
        <Stack.Navigator
            initialRouteName={hasSeenWelcome ? ROUTES.LOGIN : ROUTES.WELCOME}
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name={ROUTES.WELCOME} component={WelcomeScreen} />
            <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
            <Stack.Screen name={ROUTES.REGISTER} component={RegisterScreen} />
        </Stack.Navigator>
    );
}
