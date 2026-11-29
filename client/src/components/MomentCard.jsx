import { Image, StyleSheet, Text, View } from "react-native";
import Icon from "./shared/Icon";
import useThemeContext from "../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";
// todo sort correct by date
// todo show content alll
export default function MomentCard({
    id,
    title,
    content,
    picture,
    date,
    handleEdit,
    handleDelete,
}) {
    const { theme } = useThemeContext();

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                },
            ]}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={
                        picture?.url
                            ? { uri: picture.url }
                            : require("../assets/images/welcome.png")
                    }
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.content}>
                <View style={styles.dateContainer}>
                    <Icon
                        name="calendar-outline"
                        size={SIZES.iconMedium}
                        color={theme.colors.primary}
                    />
                    <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
                        {date}
                    </Text>
                </View>
                <Text
                    style={[styles.title, { color: theme.colors.text }]}
                    numberOfLines={1}
                >
                    {title}
                </Text>
                <Text
                    style={[styles.description, { color: theme.colors.textSecondary }]}
                    numberOfLines={2}
                >
                    {content}
                </Text>
            </View>
            <Icon name="chevron-forward-outline" color={theme.colors.secondary} />
        </View>
    );
}
// todo cleanup styles
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        padding: SPACING.sm,
        minHeight: 120,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
    },
    imageContainer: {
        width: 104,
        height: 104,
        borderRadius: BORDERS.radius.lg,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    content: {
        flex: 1,
        gap: SPACING.xs,
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.xs,
    },
    date: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
    },
    actionsContainer: {
        flexDirection: "row",
        alignItems: "stretch",
    },
    editAction: {
        width: 76,
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xs,
    },
    deleteAction: {
        width: 76,
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xs,
        borderTopRightRadius: BORDERS.radius.xl,
        borderBottomRightRadius: BORDERS.radius.xl,
    },
    actionText: {
        color: "#FFFFFF",
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
