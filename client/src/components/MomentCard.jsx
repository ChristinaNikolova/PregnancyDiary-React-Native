import { Image, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../contexts/theme/useThemeContext";
import Icon from "./shared/Icon";
import { BORDERS, SPACING, TYPOGRAPHY } from "../theme";
// todo diaries list add image for dark mode
// todo moment list add image for dark mode
export default function MomentCard({ moment }) {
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
                {moment?.picture ? (
                    <Image
                        source={require("../assets/images/welcome.png")}
                        style={styles.image}
                    />
                ) : (
                    <View
                        style={[
                            styles.imagePlaceholder,
                            { backgroundColor: theme.colors.background },
                        ]}
                    >
                        <Icon
                            name="image-outline"
                            size={28}
                            color={theme.colors.secondary}
                        />
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <View style={styles.dateContainer}>
                    <Icon name="calendar" size={16} color={theme.colors.primary} />
                    <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
                        {moment?.date}
                    </Text>
                </View>

                <Text
                    style={[styles.title, { color: theme.colors.text }]}
                    numberOfLines={1}
                >
                    {moment?.title}
                </Text>

                <Text
                    style={[styles.description, { color: theme.colors.textSecondary }]}
                    numberOfLines={2}
                >
                    {moment?.content}
                </Text>
            </View>

            <Icon name="chevron-right" size={22} color={theme.colors.secondary} />
        </View>
    );
}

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
    imagePlaceholder: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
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
        lineHeight: 20,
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
