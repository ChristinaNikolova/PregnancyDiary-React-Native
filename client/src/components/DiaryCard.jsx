import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Tag from "./shared/Tag";
import SwipeableAction from "./shared/SwipeableAction";
import SwitchContainer from "./SwitchContainer";
import useThemeContext from "../contexts/theme/useThemeContext";
import useSwipeable from "../hooks/useSwipeable";
import { BORDERS, EFFECTS, SPACING, TYPOGRAPHY } from "../theme";

export default function DiaryCard({
    id,
    title,
    subtitle,
    dueDate,
    isActive = false,
    handleToggle,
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
                handlePress={() => handleDelete(id)}
            />
        </>
    );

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
                            : isActive
                                ? theme.colors.surface
                                : theme.colors.background,
                        borderColor: isActive ? theme.colors.primary : theme.colors.border,
                    },
                ]}
                onPress={null}
            >
                <Image
                    source={require("../assets/images/welcome.png")}
                    style={[styles.image, !isActive && styles.inactiveImage]}
                    resizeMode="cover"
                />
                <View style={styles.info}>
                    <Text
                        style={[
                            styles.title,
                            {
                                color: isActive
                                    ? theme.colors.text
                                    : theme.colors.textSecondary,
                            },
                        ]}
                    >
                        {title}
                    </Text>
                    <Text
                        style={[
                            styles.subtitle,
                            {
                                color: isActive
                                    ? theme.colors.text
                                    : theme.colors.textSecondary,
                            },
                        ]}
                    >
                        Week {subtitle}
                    </Text>
                    <Text style={[styles.dueDate, { color: theme.colors.textSecondary }]}>
                        {dueDate}
                    </Text>
                    <Tag text={isActive ? "Active" : "Inactive"} />
                </View>
                <View style={styles.switch}>
                    <Text
                        style={[styles.switchLabel, { color: theme.colors.textSecondary }]}
                    >
                        {isActive ? "Current" : "Make active"}
                    </Text>
                    <SwitchContainer
                        switchValue={isActive}
                        onPress={() => handleToggle(id)}
                    />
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
    inactiveImage: {
        opacity: EFFECTS.disabledOpacity,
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
        alignItems: "flex-start",
        alignSelf: "flex-start",
        gap: SPACING.xs,
    },
    switchLabel: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
