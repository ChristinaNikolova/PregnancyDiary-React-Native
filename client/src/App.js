import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import {
  NavigationContainer,
  createNavigationContainerRef,
} from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import NetworkStatus from "./components/NetworkStatus";
import AuthProvider from "./contexts/auth/AuthProvider";
import DiaryProvider from "./contexts/diary/DiaryProvider";
import ThemeProdiver from "./contexts/theme/ThemeProvider";
import RootNavigator from "./navigation/RootNavigator";
import { ROUTES } from "./navigation/routes";

export const navigationRef = createNavigationContainerRef();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const handleNotificationNavigation = useCallback((response) => {
    const data = response?.notification?.request?.content?.data;

    if (
      data?.type !== "weekly-update" ||
      !data?.diaryId ||
      !data?.dueDate ||
      !data?.week
    ) {
      return;
    }

    if (!navigationRef.isReady()) return;

    navigationRef.navigate(ROUTES.WEEKS_NAVIGATOR, {
      screen: ROUTES.WEEKS,
      params: {
        diaryId: data.diaryId,
        dueDate: data.dueDate,
        weekNumber: data.week,
      },
    });
  }, []);

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      handleNotificationNavigation,
    );

    return () => subscription.remove();
  }, [handleNotificationNavigation]);

  const handleLastNotification = useCallback(async () => {
    const response = await Notifications.getLastNotificationResponseAsync();

    if (!response) return;

    handleNotificationNavigation(response);

    await Notifications.clearLastNotificationResponseAsync();
  }, [handleNotificationNavigation]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProdiver>
          <AuthProvider>
            <DiaryProvider>
              <NetworkStatus>
                <StatusBar style="auto" />
                <NavigationContainer
                  ref={navigationRef}
                  onReady={handleLastNotification}
                >
                  <RootNavigator />
                </NavigationContainer>
              </NetworkStatus>
            </DiaryProvider>
          </AuthProvider>
        </ThemeProdiver>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
