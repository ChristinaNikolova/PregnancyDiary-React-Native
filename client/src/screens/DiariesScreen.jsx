import { useState } from "react";
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DiaryCard from "../components/DiaryCard";
import CustomAlert from "../components/shared/CustomAlert";
import EmptyState from "../components/shared/EmptyState";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import PrimaryButton from "../components/shared/PrimaryButton";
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
    primaryButtonText,
} from "../utils/constants/global";
import { getCurrentWeek } from "../utils/helpers/pregnancy";
import { triggerHaptic } from "../utils/native-helpers/haptics";

export default function DiariesScreen({ navigation }) {
    const { theme } = useThemeContext();
    const { refreshDiary } = useDiaryContext();

    const [refreshing, setRefreshing] = useState(false);
    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.DIARIES}`;
    const { values: diaries, execute, loading } = useFetch(url);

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

    const handleToggle = async (id) => {
        try {
            await execute(`${url}/${id}/setActive`, httpMethods.PUT);
            await refreshDiary();
            showAlert({
                type: "success",
                title: "Diary activated!",
                message: "Your pregnancy diary is now active.",
            });
        } catch (error) {
            showAlert({
                message: error.message,
            });
        }
    };

    const handleDelete = async (id) => {
        triggerHaptic();

        try {
            await execute(`${url}/${id}`, httpMethods.DELETE);
            await execute(url);
            await refreshDiary();
        } catch (error) {
            showAlert({
                message: error.message,
            });
        }
    };

    const handleEdit = (id) => {
        triggerHaptic();
        navigation.navigate(ROUTES.DIARY_FORM, {
            diary: diaries.find((d) => d.id === id),
            mode: formMode.UPDATE,
        });
    };

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <FlatList
                data={diaries ?? []}
                renderItem={({ item }) => {
                    return (
                        <DiaryCard
                            id={item.id}
                            title={item.title}
                            subtitle={getCurrentWeek(item.dueDate)}
                            dueDate={item.dueDate}
                            gender={item.gender}
                            isActive={item.isActive}
                            description={item.description}
                            handleToggle={handleToggle}
                            handleEdit={handleEdit}
                            handleDelete={handleDelete}
                        />
                    );
                }}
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
                    <>
                        <View style={styles.header}>
                            <View style={styles.headerText}>
                                <Text style={[styles.title, { color: theme.colors.text }]}>
                                    My Diaries
                                </Text>
                                <Text
                                    style={[
                                        styles.subtitle,
                                        { color: theme.colors.textSecondary },
                                    ]}
                                >
                                    Your pregnancy journeys
                                </Text>
                            </View>
                        </View>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                All diaries
                            </Text>
                            <Text
                                style={[
                                    styles.diaryCount,
                                    { color: theme.colors.textSecondary },
                                ]}
                            >
                                {diaries?.length ?? 0} diaries
                            </Text>
                        </View>
                    </>
                }
                ListEmptyComponent={
                    loading ? (
                        <ListActivityIndicator />
                    ) : (
                        <EmptyState text={errorMessagesNoItems.NO_DIARIES} />
                    )
                }
            />
            <View style={styles.button}>
                <PrimaryButton
                    buttonText={primaryButtonText.NEW_DIARY}
                    handlePress={() =>
                        navigation.navigate(ROUTES.DIARY_FORM, { mode: formMode.CREATE })
                    }
                />
            </View>
            <CustomAlert {...alert} onClose={hideAlert} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        gap: SPACING.md,
        padding: SPACING.md,
        paddingBottom: SPACING.xxl,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: SPACING.xl,
    },
    headerText: {
        flex: 1,
        gap: SPACING.xs,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xxl,
        lineHeight: TYPOGRAPHY.lineHeight.xxl,
    },
    subtitle: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
        lineHeight: TYPOGRAPHY.lineHeight.md,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.lg,
    },
    diaryCount: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    button: {
        marginBottom: SPACING.xxxl,
    },
});
