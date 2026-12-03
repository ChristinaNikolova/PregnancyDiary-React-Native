import { useCallback } from "react";
import { getCurrentWeek, getWeekStartDate } from "../utils/helpers/pregnancy";
import useNotifications from "./useNotifications";

export default function useWeeklyNotifications() {
    const {
        requestPermissions,
        scheduleNotification,
        cancelWeeklyNotifications,
    } = useNotifications();

    const scheduleWeeklyNotifications = useCallback(
        async ({ dueDate, diaryId, notificationsEnabled }) => {
            if (!notificationsEnabled) {
                await cancelWeeklyNotifications();
                return;
            }

            if (!dueDate || !diaryId) return;

            const currentWeek = getCurrentWeek(dueDate);

            if (!currentWeek) return;

            const hasPermission = await requestPermissions();

            if (!hasPermission) return;

            await cancelWeeklyNotifications();

            const lastWeek = Math.min(currentWeek + 4, 40);

            for (let week = currentWeek + 1; week <= lastWeek; week++) {
                const date = getWeekStartDate(dueDate, week);

                if (!date || date <= new Date()) continue;

                await scheduleNotification({
                    title: `Hello, Week ${week}! 💕`,
                    body: "A new week of your pregnancy begins. Discover your baby's development!",
                    date,
                    week,
                    diaryId,
                    dueDate,
                });
            }
        },
        [requestPermissions, scheduleNotification, cancelWeeklyNotifications],
    );

    return { scheduleWeeklyNotifications };
}
