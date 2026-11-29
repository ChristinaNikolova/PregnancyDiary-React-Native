import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Tag from "./shared/Tag";
import SwipeableAction from "./shared/SwipeableAction";
import SwitchContainer from "./SwitchContainer";
import useThemeContext from "../contexts/theme/useThemeContext";
import useSwipeable from "../hooks/useSwipeable";
import { BORDERS, SPACING, TYPOGRAPHY } from "../theme";

export default function DiaryCard({
    id,
    title,
    subtitle,
    dueDate,
    isActive = false,
    handleEdit,
    handleDelete,
}) {
    const { theme } = useThemeContext();
    const swipeProps = useSwipeable();

    const renderRightActions = (progress) => (
        <>
            <SwipeableAction
                iconName="pencil"
                progress={progress}
                handlePress={handleEdit}
            />
            <SwipeableAction
                iconName="trash-outline"
                progress={progress}
                handlePress={handleDelete}
            />
        </>
    );
    // todo creane styles
    return (
        <ReanimatedSwipeable
            renderRightActions={renderRightActions}
            {...swipeProps}
        >
            <Pressable
                style={({ pressed }) => [
                    styles.container,
                    {
                        backgroundColor: pressed
                            ? theme.colors.secondary
                            : theme.colors.surface,
                        borderColor: theme.colors.border,
                    },
                ]}
                onPress={null}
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
                        Week {subtitle}
                    </Text>
                    <Text style={[styles.dueDate, { color: theme.colors.textSecondary }]}>
                        {dueDate}
                    </Text>
                    <Tag text={isActive ? "Active" : "Inactive"} />
                </View>
                <View style={styles.switch}>
                    <SwitchContainer switchValue={isActive} onPress={null} />
                </View>
            </Pressable>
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
        width: "30%",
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
});
