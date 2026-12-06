import { useEffect, useRef, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomAlert from "../components/shared/CustomAlert";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import NavigationHeader from "../components/shared/NavigationHeader";
import WeekCard from "../components/week/WeekCard";
import useDiaryContext from "../contexts/diary/useDiaryContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import useAlert from "../hooks/useAlert";
import useFetch from "../hooks/useFetch";
import { ROUTES } from "../navigation/routes";
import { SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { getCurrentWeek, isUpcoming } from "../utils/helpers/pregnancy";

export default function WeeksScreen({ route, navigation }) {
    const weekNumber = route.params?.weekNumber;

    const { theme } = useThemeContext();
    const { diary } = useDiaryContext();

    const dueDate = diary?.dueDate;
    const url = `${apiPaths.DIARIES}/${diary.id}/weeks`;
    const currentWeek = getCurrentWeek(dueDate);

    const [refreshing, setRefreshing] = useState(false);
    const openedNotificationWeek = useRef(false);

    const { alert, showAlert, hideAlert } = useAlert();

    const { values: weeks, loading, execute } = useFetch(url);

    useEffect(() => {
        if (
            !weekNumber ||
            !weeks?.length ||
            loading ||
            openedNotificationWeek.current
        ) {
            return;
        }

        const selectedWeek = weeks.find(
            (item) => Number(item.title) === Number(weekNumber),
        );

        if (!selectedWeek) return;

        openedNotificationWeek.current = true;

        navigation.navigate(ROUTES.WEEK_DETAILS, {
            id: selectedWeek.id,
            title: selectedWeek.title,
            dueDate,
            weeks,
        });
    }, [weekNumber, weeks, loading, navigation, dueDate]);

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await execute(url);
        } catch (error) {
            showAlert({
                message: error.message,
            });
        } finally {
            setRefreshing(false);
        }
    };

    if (loading && !weeks?.length) {
        return (
            <>
                <ListActivityIndicator />
                <CustomAlert {...alert} onClose={hideAlert} />
            </>
        );
    }

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <NavigationHeader text="Pregnancy Weeks" />
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                Follow your baby's development week by week.
            </Text>
            <FlatList
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={[theme.colors.primary]}
                        tintColor={theme.colors.primary}
                    />
                }
                data={weeks ?? []}
                renderItem={({ item }) => {
                    const status = isUpcoming(item.title, currentWeek);

                    return (
                        <WeekCard
                            id={item.id}
                            title={item.title}
                            dueDate={dueDate}
                            weeks={weeks}
                            disabled={status}
                        />
                    );
                }}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
            <CustomAlert {...alert} onClose={hideAlert} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SPACING.md,
        paddingBottom: SPACING.xxxl,
    },
    subtitle: {
        marginBottom: SPACING.xl,
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.lg,
        textAlign: "center",
    },
    listContent: {
        paddingBottom: SPACING.xl,
    },
    row: {
        justifyContent: "space-between",
        marginBottom: SPACING.md,
    },
});
