import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import NetworkStatus from "./components/NetworkStatus";
import AuthProvider from "./contexts/auth/AuthProvider";
import ThemeProdiver from "./contexts/theme/ThemeProvider";
import RootNavigator from "./navigation/RootNavigator";

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProdiver>
          <AuthProvider>
            <NetworkStatus>
              <StatusBar style="auto" />
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </NetworkStatus>
          </AuthProvider>
        </ThemeProdiver>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
