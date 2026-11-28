import useThemeContext from "../contexts/theme/useThemeContext";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Icon from "../components/shared/Icon";
import DiaryCard from "../components/DiaryCard";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";
// todo pull to rrefresh
export default function DiariesScreen() {
    const { theme } = useThemeContext();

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
                <View
                    style={[
                        styles.headerIcon,
                        { backgroundColor: theme.colors.secondary },
                    ]}
                >
                    <Icon
                        name="book-outline"
                        size={SIZES.iconDefault}
                        color={theme.colors.primary}
                    />
                </View>
            </View>

            <View style={styles.diariesList}>
                <DiaryCard
                    theme={theme}
                    title="Pregnancy Diary"
                    subtitle="Week 24"
                    dueDate="Due date: 15 Mar 2027"
                    isActive
                />
                <DiaryCard
                    theme={theme}
                    title="Pregnancy Diary"
                    subtitle="Week 12"
                    dueDate="Due date: 28 Jun 2027"
                />
                <DiaryCard
                    theme={theme}
                    title="Pregnancy Diary"
                    subtitle="Week 8"
                    dueDate="Due date: 10 Aug 2027"
                />
            </View>

            <Pressable
                style={[styles.createButton, { backgroundColor: theme.colors.primary }]}
            >
                <Icon
                    name="add-outline"
                    size={SIZES.iconDefault}
                    color={theme.colors.white}
                />
                <Text style={[styles.createButtonText, { color: theme.colors.white }]}>
                    Create New Diary
                </Text>
            </Pressable>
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
    headerIcon: {
        width: 44,
        height: 44,
        borderRadius: BORDERS.radius.lg,
        alignItems: "center",
        justifyContent: "center",
    },
    diariesList: {
        gap: SPACING.md,
    },
    createButton: {
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.sm,
        marginTop: SPACING.xl,
        paddingHorizontal: SPACING.lg,
        borderRadius: BORDERS.radius.xxl,
    },
    createButtonText: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
});
