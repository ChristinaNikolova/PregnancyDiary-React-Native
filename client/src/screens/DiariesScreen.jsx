import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import DiaryCard from "../components/DiaryCard";
import PrimaryButton from "../components/shared/PrimaryButton";
import useThemeContext from "../contexts/theme/useThemeContext";
import { triggerHaptic } from "../utils/native-helpers/haptics";
import { SPACING, TYPOGRAPHY } from "../theme";
import useFetch from "../hooks/useFetch";
import { apiPaths } from "../utils/constants/api";
import EmptyState from "../components/shared/EmptyState";
import { errorMessagesNoItems, httpMethods } from "../utils/constants/global";
import { useState } from "react";
import RefreshControlWrapper from "../components/shared/RefreshControlWrapper";
import { getCurrentWeek } from "../utils/helpers/pregnancy";

export default function DiariesScreen({ navigation }) {
    const { theme } = useThemeContext();
    const [refreshing, setRefreshing] = useState(false);

    const url = `${apiPaths.DIARIES}`;
    const { values: diaries, execute, loading } = useFetch(url);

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

    const handleToggle = async (id) => {
        await execute(`${url}/${id}/setActive`, httpMethods.PUT);
    };

    const handleEdit = (id) => {
        triggerHaptic();
        navigation.navigate("DiaryForm", {
            diary: diaries.find((d) => d.id === id),
            mode: "update",
        });
    };

    const handleDelete = async (id) => {
        triggerHaptic();
        await execute(`${url}/${id}`, httpMethods.DELETE);
        await execute(url);
    };
    // todo sort active
    // todo sort view newest oldest
    // todo add mode for dieary form
    return (
        <View
            style={[styles.container, { backgroundColor: theme.colors.background }]}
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
                    <RefreshControlWrapper
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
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
                        <View style={styles.loading}>
                            <ActivityIndicator size="large" color={theme.colors.primary} />
                        </View>
                    ) : (
                        <EmptyState text={errorMessagesNoItems.NO_DIARIES} />
                    )
                }
            />
            <View style={styles.button}>
                <PrimaryButton
                    buttonText="Create New Diary"
                    handlePress={() => navigation.navigate("DiaryForm")}
                />
            </View>
        </View>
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
    loading: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
