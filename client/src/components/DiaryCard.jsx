import useThemeContext from "../contexts/theme/useThemeContext";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Icon from "./shared/Icon";
import { BORDERS, SPACING, TYPOGRAPHY, SIZES } from "../theme";

export default function DiaryCard({
    title,
    subtitle,
    dueDate,
    isActive = false,
}) {
    const { theme } = useThemeContext();

    const renderRightActions = () => (
        <View style={styles.actions}>
            <Pressable
                style={[styles.actionButton, { backgroundColor: theme.colors.accent }]}
            >
                <Icon
                    name="create-outline"
                    size={SIZES.iconDefault}
                    color={theme.colors.white}
                />
                <Text style={styles.actionText}>Edit</Text>
            </Pressable>
            <Pressable
                style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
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
                    <Text style={[styles.diaryTitle, { color: theme.colors.text }]}>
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
                    <Text style={[styles.dueDate, { color: theme.colors.textSecondary }]}>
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
                        <Text style={[styles.statusText, { color: theme.colors.text }]}>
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
});
