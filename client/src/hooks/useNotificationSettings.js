import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";
import { asyncStorageKeys } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";
import useNotifications from "./useNotifications";

export default function useNotificationSettings() {
    const { requestPermissions } = useNotifications();

    const [notificationsEnabled, setNotificationsEnabled] = useState(false);
    const [loading, setLoading] = useState(true);

    const refreshNotificationsEnabled = useCallback(async () => {
        try {
            const value = await AsyncStorage.getItem(
                asyncStorageKeys.NOTIFICATIONS_KEY,
            );
            setNotificationsEnabled(value === "true");
        } catch (error) {
            logError(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshNotificationsEnabled();
    }, [refreshNotificationsEnabled]);

    const updateNotificationsEnabled = useCallback(
        async (enabled) => {
            try {
                if (enabled) {
                    const granted = await requestPermissions();

                    if (!granted) return;
                }

                await AsyncStorage.setItem(
                    asyncStorageKeys.NOTIFICATIONS_KEY,
                    String(enabled),
                );

                setNotificationsEnabled(enabled);
            } catch (error) {
                logError(error);
            }
        },
        [requestPermissions],
    );

    return {
        notificationsEnabled,
        updateNotificationsEnabled,
        refreshNotificationsEnabled,
        loading,
    };
}
