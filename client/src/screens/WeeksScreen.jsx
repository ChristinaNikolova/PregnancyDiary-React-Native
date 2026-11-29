import { useState } from "react";
import useThemeContext from "../contexts/theme/useThemeContext";
import useFetch from "../hooks/useFetch";
import {
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";
import WeekCard from "../components/week/WeekCard";
import { apiPaths } from "../utils/constants/api";
import { getCurrentWeek, isUpcoming } from "../utils/helpers/pregnancy";
import { SPACING, TYPOGRAPHY } from "../theme";

export default function WeeksScreen({ route }) {
    const dueDate = route.params.dueDate;
    const diaryId = route.params.diaryId;

    const { theme } = useThemeContext();

    const url = `${apiPaths.DIARIES}/${diaryId}/weeks`;
    const currentWeek = getCurrentWeek(dueDate);

    const [refreshing, setRefreshing] = useState(false);

    const { values: weeks, loading, execute } = useFetch(url);

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await execute(url);
        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setRefreshing(false);
        }
    };

    return (
        <View
            style={[styles.container, { backgroundColor: theme.colors.background }]}
        >
            <Text style={[styles.title, { color: theme.colors.textSecondary }]}>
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
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SPACING.md,
    },
    title: {
        marginBottom: SPACING.xxxl,
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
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
