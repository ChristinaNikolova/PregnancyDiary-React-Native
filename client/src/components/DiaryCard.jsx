import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Tag from "./shared/Tag";
import SwipeableAction from "./shared/SwipeableAction";
import SwitchContainer from "./SwitchContainer";
import useThemeContext from "../contexts/theme/useThemeContext";
import useSwipeable from "../hooks/useSwipeable";
import { BORDERS, EFFECTS, SPACING, TYPOGRAPHY } from "../theme";
import { useState } from "react";

export default function DiaryCard({
    id,
    title,
    subtitle,
    dueDate,
    gender,
    isActive = false,
    description,
    handleToggle,
    handleEdit,
    handleDelete,
}) {
    const { theme } = useThemeContext();
    const swipeProps = useSwipeable();

    const [expanded, setExpanded] = useState(false);

    const renderRightActions = (progress) => (
        <>
            <SwipeableAction
                iconName="pencil"
                progress={progress}
                handlePress={() => handleEdit(id)}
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
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: isActive
                            ? theme.colors.surface
                            : theme.colors.background,
                        borderColor: isActive ? theme.colors.primary : theme.colors.border,
                    },
                ]}
            >
                <View style={styles.mainContent}>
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
                        <Text
                            style={[styles.dueDate, { color: theme.colors.textSecondary }]}
                        >
                            {dueDate}
                        </Text>
                        <Text
                            style={[styles.gender, { color: theme.colors.textSecondary }]}
                        >
                            {gender}
                        </Text>
                        <Tag text={isActive ? "Active" : "Inactive"} />
                    </View>
                    <View style={styles.switch}>
                        <Text
                            style={[
                                styles.switchLabel,
                                { color: theme.colors.textSecondary },
                            ]}
                        >
                            {isActive ? "Current" : "Make active"}
                        </Text>
                        <SwitchContainer
                            switchValue={isActive}
                            onPress={() => handleToggle(id)}
                        />
                    </View>
                </View>
                <View style={styles.descriptionSection}>
                    <Pressable onPress={() => setExpanded((prev) => !prev)}>
                        <Text
                            style={[
                                styles.descriptionAction,
                                { color: theme.colors.primary },
                            ]}
                        >
                            {expanded ? "Hide description" : "Show description"}
                        </Text>
                    </Pressable>
                    {expanded ? (
                        <View
                            style={[
                                styles.descriptionContainer,
                                { backgroundColor: theme.colors.background },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.description,
                                    { color: theme.colors.textSecondary },
                                ]}
                            >
                                {description}
                            </Text>
                        </View>
                    ) : null}
                </View>
            </View>
        </ReanimatedSwipeable>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: SPACING.md,
        minHeight: 132,
        padding: SPACING.md,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
    },
    mainContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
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
    gender: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
        textTransform: "capitalize"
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
    descriptionSection: {
        gap: SPACING.sm,
    },
    descriptionContainer: {
        padding: SPACING.md,
        borderRadius: BORDERS.radius.md,
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
    },
    descriptionAction: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
});
