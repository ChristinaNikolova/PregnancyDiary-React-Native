import { FlatList, StyleSheet, Text, View } from "react-native";
import DiaryCard from "../components/DiaryCard";
import PrimaryButton from "../components/shared/PrimaryButton";
import useThemeContext from "../contexts/theme/useThemeContext";
import { triggerHaptic } from "../utils/native-helpers/haptics";
import { SPACING, TYPOGRAPHY } from "../theme";
import useFetch from "../hooks/useFetch";
import { apiPaths } from "../utils/constants/api";
import EmptyState from "../components/shared/EmptyState";
import { errorMessagesNoItems } from "../utils/constants/global";
// todo pull to refresh
export default function DiariesScreen({ navigation }) {
    const { theme } = useThemeContext();

    const { values: diaries, execute, loading } = useFetch(`${apiPaths.DIARIES}`);

    console.log("Diaries");

    const handleEdit = () => {
        triggerHaptic();
        //navigation.navigate("WeekUpdate", { id: currentWeekId.current });
    };

    const handleDelete = () => {
        triggerHaptic();
        // navigation.navigate("WeekUpdate", { id: currentWeekId.current });
    };

    return (
        <FlatList
            data={diaries ?? []}
            renderItem={({ item }) => {
                return (
                    <DiaryCard
                        id={item.id}
                        title={item.title}
                        subtitle="Week 24"
                        dueDate={item.dueDate}
                        isActive={item.isActive}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                    />
                );
            }}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.content}
            style={{ backgroundColor: theme.colors.background }}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
                <>
                    <View style={styles.header}>
                        <View style={styles.headerText}>
                            <Text style={[styles.title, { color: theme.colors.text }]}>
                                My Diaries
                            </Text>
                            <Text
                                style={[styles.subtitle, { color: theme.colors.textSecondary }]}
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
                            style={[styles.diaryCount, { color: theme.colors.textSecondary }]}
                        >
                            {diaries?.length} diaries
                        </Text>
                    </View>
                </>
            }
            ListEmptyComponent={<EmptyState text={errorMessagesNoItems.NO_DIARIES} />}
            ListFooterComponent={
                <View style={styles.button}>
                    <PrimaryButton
                        buttonText="Create New Diary"
                        handlePress={() => navigation.navigate("CreateDiary")}
                    />
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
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
