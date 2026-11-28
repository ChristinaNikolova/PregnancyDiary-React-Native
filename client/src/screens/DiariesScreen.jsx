import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";
import { ReanimatedSwipeable } from "react-native-gesture-handler";
import Icon from "../components/shared/Icon";
import useThemeContext from "../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";

export default function DiariesScreen() {
    const { theme } = useThemeContext();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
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
                        3 diaries
                    </Text>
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
                    style={[
                        styles.createButton,
                        { backgroundColor: theme.colors.primary },
                    ]}
                >
                    <Icon
                        name="add-outline"
                        size={SIZES.iconDefault}
                        color={theme.colors.white}
                    />
                    <Text
                        style={[
                            styles.createButtonText,
                            { color: theme.colors.white },
                        ]}
                    >
                        Create New Diary
                    </Text>
                </Pressable>
            </ScrollView>
        </View>
    );
}

function DiaryCard({ theme, title, subtitle, dueDate, isActive = false }) {
    const renderRightActions = () => (
        <View style={styles.actions}>
            <Pressable
                style={[
                    styles.actionButton,
                    { backgroundColor: theme.colors.accent },
                ]}
            >
                <Icon
                    name="create-outline"
                    size={SIZES.iconDefault}
                    color={theme.colors.white}
                />
                <Text style={styles.actionText}>Edit</Text>
            </Pressable>
            <Pressable
                style={[
                    styles.actionButton,
                    { backgroundColor: theme.colors.error },
                ]}
            >
                <Icon
                    name="trash-outline"
                    size={SIZES.iconDefault}
                    color={theme.colors.white}
                />
                <Text style={styles.actionText}>Delete</Text>
            </Pressable>
        </View>
    );

    return (
        <ReanimatedSwipeable
            renderRightActions={renderRightActions}
            overshootRight={false}
        >
            <View
                style={[
                    styles.diaryCard,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border,
                    },
                ]}
            >
                <View
                    style={[
                        styles.diaryImage,
                        { backgroundColor: theme.colors.secondary },
                    ]}
                >
                    <Icon
                        name="heart-outline"
                        size={SIZES.iconLarge}
                        color={theme.colors.primary}
                    />
                    <Icon
                        name="baby-outline"
                        size={SIZES.iconDefault}
                        color={theme.colors.primary}
                    />
                </View>

                <View style={styles.diaryInfo}>
                    <Text
                        style={[
                            styles.diaryTitle,
                            { color: theme.colors.text },
                        ]}
                    >
                        {title}
                    </Text>
                    <Text
                        style={[
                            styles.diarySubtitle,
                            { color: theme.colors.textSecondary },
                        ]}
                    >
                        {subtitle}
                    </Text>
                    <Text
                        style={[
                            styles.dueDate,
                            { color: theme.colors.textSecondary },
                        ]}
                    >
                        {dueDate}
                    </Text>

                    <View
                        style={[
                            styles.statusTag,
                            {
                                backgroundColor: isActive
                                    ? theme.colors.secondary
                                    : theme.colors.background,
                            },
                        ]}
                    >
                        <View
                            style={[
                                styles.statusDot,
                                {
                                    backgroundColor: isActive
                                        ? theme.colors.sage
                                        : theme.colors.textSecondary,
                                },
                            ]}
                        />
                        <Text
                            style={[
                                styles.statusText,
                                { color: theme.colors.text },
                            ]}
                        >
                            {isActive ? "Active" : "Inactive"}
                        </Text>
                    </View>
                </View>

                <Switch
                    value={isActive}
                    trackColor={{
                        false: theme.colors.border,
                        true: theme.colors.primary,
                    }}
                    thumbColor={theme.colors.white}
                />
            </View>
        </ReanimatedSwipeable>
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
    },
    diaryCard: {
        minHeight: 132,
        flexDirection: "row",
        alignItems: "center",
        padding: SPACING.md,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
        gap: SPACING.md,
    },
    diaryImage: {
        width: 88,
        height: 100,
        borderRadius: BORDERS.radius.lg,
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xs,
    },
    diaryInfo: {
        flex: 1,
        alignItems: "flex-start",
        gap: SPACING.xs,
    },
    diaryTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    diarySubtitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    dueDate: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    statusTag: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.xs,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        borderRadius: BORDERS.radius.lg,
        marginTop: SPACING.xs,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: BORDERS.radius.xs,
    },
    statusText: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    actions: {
        flexDirection: "row",
        alignItems: "stretch",
        gap: SPACING.xs,
        marginLeft: SPACING.sm,
    },
    actionButton: {
        width: 68,
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xs,
        borderRadius: BORDERS.radius.lg,
    },
    actionText: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
        color: "#FFFFFF",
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

