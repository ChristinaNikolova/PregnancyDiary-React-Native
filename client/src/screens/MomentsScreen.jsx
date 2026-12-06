import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useMemo, useRef, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MomentCard from "../components/moment/MomentCard";
import CustomAlert from "../components/shared/CustomAlert";
import EmptyState from "../components/shared/EmptyState";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import NavigationHeader from "../components/shared/NavigationHeader";
import PressableIcon from "../components/shared/PressableIcon";
import SearchInput from "../components/shared/SearchInput";
import useDiaryContext from "../contexts/diary/useDiaryContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import useAlert from "../hooks/useAlert";
import useFetch from "../hooks/useFetch";
import { ROUTES } from "../navigation/routes";
import { SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import {
    errorMessagesNoItems,
    formMode,
    httpMethods,
} from "../utils/constants/global";
import { triggerHaptic } from "../utils/native-helpers/haptics";

export default function MomentsScreen({ navigation }) {
    const { diary } = useDiaryContext();
    const diaryId = diary?.id;

    const { theme } = useThemeContext();

    const isFirstFocus = useRef(true);

    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortDescending, setSortDescending] = useState(true);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.DIARIES}/${diaryId}/moments`;
    const { values: moments, execute, loading } = useFetch(url);

    const filteredMoments = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return (Array.isArray(moments) ? moments : [])
            .filter((moment) => moment.title?.toLowerCase().includes(query))
            .sort((a, b) =>
                sortDescending
                    ? new Date(b.date) - new Date(a.date)
                    : new Date(a.date) - new Date(b.date),
            );
    }, [moments, searchQuery, sortDescending]);

    useFocusEffect(
        useCallback(() => {
            if (isFirstFocus.current) {
                isFirstFocus.current = false;
                return;
            }

            execute(url, httpMethods.GET).catch((error) => {
                showAlert({
                    message: error.message,
                });
            });
        }, [execute, url, showAlert]),
    );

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

    const handleEdit = (id) => {
        triggerHaptic();
        navigation.navigate(ROUTES.MOMENT_FORM, {
            moment: moments.find((m) => m.id === id),
            mode: formMode.UPDATE,
        });
    };

    const handleDelete = async (id) => {
        triggerHaptic();
        try {
            await execute(`${apiPaths.MOMENTS}/${id}`, httpMethods.DELETE);
            await execute(url);
        } catch (error) {
            showAlert({
                message: error.message,
            });
        }
    };

    const momentIds = filteredMoments.map((moment) => moment.id);

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <NavigationHeader />
            <FlatList
                data={filteredMoments ?? []}
                renderItem={({ item }) => (
                    <MomentCard
                        id={item.id}
                        title={item.title}
                        content={item.content}
                        date={item.date}
                        picture={item.picture}
                        momentIds={momentIds}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                    />
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={[theme.colors.primary]}
                        tintColor={theme.colors.primary}
                    />
                }
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            My Moments ♡
                        </Text>
                        <Text
                            style={[styles.subtitle, { color: theme.colors.textSecondary }]}
                        >
                            Your special pregnancy memories
                        </Text>
                        <View style={styles.actionWrapper}>
                            <View style={styles.search}>
                                <SearchInput
                                    searchQuery={searchQuery}
                                    handleSearch={setSearchQuery}
                                    placeholder="Search moments..."
                                />
                            </View>
                            <PressableIcon
                                iconName={sortDescending ? "arrow-down" : "arrow-up"}
                                handlePress={() => setSortDescending((prev) => !prev)}
                            />
                        </View>
                    </View>
                }
                ListEmptyComponent={
                    <EmptyState text={errorMessagesNoItems.NO_MOMENTS} />
                }
            />
            {loading && <ListActivityIndicator overlay />}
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
    header: {
        alignItems: "center",
        gap: SPACING.sm,
        marginTop: SPACING.lg,
        marginBottom: SPACING.lg,
    },
    actionWrapper: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: SPACING.xxl,
    },
    search: {
        flex: 1,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
    },
    subtitle: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    content: {
        gap: SPACING.md,
        paddingBottom: SPACING.md,
    },
});
