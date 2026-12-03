import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";
import { logError } from "../utils/helpers/logger";

// TODO: Extract keys into a separate file.
const NOTIFICATIONS_KEY = "weeklyNotificationsEnabled";

export default function useNotificationSettings() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);
    const [loading, setLoading] = useState(true);

    const refreshNotificationsEnabled = useCallback(async () => {
        try {
            const value = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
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

    const updateNotificationsEnabled = useCallback(async (enabled) => {
        try {
            await AsyncStorage.setItem(NOTIFICATIONS_KEY, String(enabled));
            setNotificationsEnabled(enabled);
        } catch (error) {
            logError(error);
        }
    }, []);

    return {
        notificationsEnabled,
        updateNotificationsEnabled,
        refreshNotificationsEnabled,
        loading,
    };
}
