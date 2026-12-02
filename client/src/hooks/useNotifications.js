import * as Notifications from "expo-notifications";
import { useCallback } from "react";
import { Platform } from "react-native";

export default function useNotifications() {
    const requestPermissions = useCallback(async () => {
        if (Platform.OS === "android") {
            await Notifications.setNotificationChannelAsync("weekly-updates", {
                name: "Weekly pregnancy updates",
                importance: Notifications.AndroidImportance.HIGH,
            });
        }

        const { status: existingStatus } =
            await Notifications.getPermissionsAsync();

        if (existingStatus === "granted") return true;

        const { status } = await Notifications.requestPermissionsAsync();

        return status === "granted";
    }, []);

    const scheduleNotification = useCallback(
        async ({ title, body, date, week, diaryId, dueDate }) => {
            if (date <= new Date()) return null;

            return Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    data: {
                        type: "weekly-update",
                        week,
                        diaryId,
                        dueDate,
                    },
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.DATE,
                    date,
                    ...(Platform.OS === "android" && {
                        channelId: "weekly-updates",
                    }),
                },
            });
        },
        [],
    );

    const cancelWeeklyNotifications = useCallback(async () => {
        const scheduledNotifications =
            await Notifications.getAllScheduledNotificationsAsync();

        const weeklyNotifications = scheduledNotifications.filter(
            (notification) => notification.content.data?.type === "weekly-update",
        );

        await Promise.all(
            weeklyNotifications.map((notification) =>
                Notifications.cancelScheduledNotificationAsync(notification.identifier),
            ),
        );
    }, []);

    return {
        requestPermissions,
        scheduleNotification,
        cancelWeeklyNotifications,
    };
}
