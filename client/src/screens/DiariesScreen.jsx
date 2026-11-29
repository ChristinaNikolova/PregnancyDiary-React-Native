import { ScrollView, StyleSheet, Text, View } from "react-native";
import DiaryCard from "../components/DiaryCard";
import PrimaryButton from "../components/shared/PrimaryButton";
import useThemeContext from "../contexts/theme/useThemeContext";
import { triggerHaptic } from "../utils/native-helpers/haptics";
import { SPACING, TYPOGRAPHY } from "../theme";
// todo pull to refresh
export default function DiariesScreen() {
    const { theme } = useThemeContext();

    const handleEdit = () => {
        triggerHaptic();
        //navigation.navigate("WeekUpdate", { id: currentWeekId.current });
    };

    const handleDelete = () => {
        triggerHaptic();
        // navigation.navigate("WeekUpdate", { id: currentWeekId.current });
    };

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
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
                    3 diaries
                </Text>
            </View>
            <View style={styles.diariesList}>
                <DiaryCard
                    id="1"
                    title="Pregnancy Diary"
                    subtitle="Week 24"
                    dueDate="Due date: 15 Mar 2027"
                    isActive
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />
                <DiaryCard
                    id="2"
                    title="Pregnancy Diary"
                    subtitle="Week 12"
                    dueDate="Due date: 28 Jun 2027"
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />
                <DiaryCard
                    id="3"
                    title="Pregnancy Diary"
                    subtitle="Week 8"
                    dueDate="Due date: 10 Aug 2027"
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />
            </View>
            <PrimaryButton buttonText="Create New Diary" />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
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
    diariesList: {
        gap: SPACING.md,
        marginBottom: SPACING.xxxl,
    },
});
