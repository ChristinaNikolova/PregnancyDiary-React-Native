import useThemeContext from "../contexts/theme/useThemeContext";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Icon from "./shared/Icon";
import Tag from "./shared/Tag";
import SwitchContainer from "./SwitchContainer";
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
                <Text style={[styles.actionText, { color: theme.colors.white }]}>
                    Edit
                </Text>
            </Pressable>
            <Pressable
                style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
            >
                <Icon
                    name="trash-outline"
                    size={SIZES.iconDefault}
                    color={theme.colors.white}
                />
                <Text style={[styles.actionText, { color: theme.colors.white }]}>
                    Delete
                </Text>
            </Pressable>
        </View>
    );
    // todo creane styles
    // todo add image
    return (
        <ReanimatedSwipeable
            renderRightActions={renderRightActions}
            overshootRight={false}
        >
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border,
                    },
                ]}
            >
                <Image
                    source={require("../assets/images/welcome.png")}
                    style={styles.image}
                    resizeMode="cover"
                />
                <View style={styles.info}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        {title}
                    </Text>
                    <Text
                        style={[styles.subtitle, { color: theme.colors.textSecondary }]}
                    >
                        {subtitle}
                    </Text>
                    <Text style={[styles.dueDate, { color: theme.colors.textSecondary }]}>
                        {dueDate}
                    </Text>
                    <Tag text={isActive ? "Active" : "Inactive"} />
                </View>
                <View style={styles.switch}>
                    <SwitchContainer switchValue={isActive} onPress={null} />
                </View>
            </View>
        </ReanimatedSwipeable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        minHeight: 132,
        padding: SPACING.md,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
    },
    image: {
        width: "40%",
        aspectRatio: 1,
        borderRadius: BORDERS.radius.xl,
    },
    info: {
        flex: 1,
        alignItems: "flex-start",
        gap: SPACING.xs,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    subtitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    dueDate: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    switch: {
        alignSelf: "flex-start",
    },
    actions: {
        flexDirection: "row",
        alignItems: "stretch",
        gap: SPACING.xs,
        marginLeft: SPACING.sm,
    },
    actionButton: {
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xs,
        width: 68,
        borderRadius: BORDERS.radius.lg,
    },
    actionText: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
