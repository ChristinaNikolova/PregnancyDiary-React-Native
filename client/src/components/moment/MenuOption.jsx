import { Pressable, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING, TYPOGRAPHY } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "../shared/Icon";

export default function MenuOption({
    iconName,
    label,
    showDivider = true,
    isCopied = false,
    handlePress,
}) {
    const { theme } = useThemeContext();

    const handlePressOption = () => {
        triggerHaptic();
        handlePress();
    };

    return (
        <>
            <Pressable style={styles.menuItem} onPress={handlePressOption}>
                <Icon
                    name={isCopied ? "checkmark-outline" : iconName}
                    color={isCopied ? theme.colors.primary : theme.colors.text}
                />
                <Text style={[styles.menuText, { color: theme.colors.text }]}>
                    {label}
                </Text>
            </Pressable>
            {showDivider && (
                <View
                    style={[styles.divider, { backgroundColor: theme.colors.border }]}
                />
            )}
        </>
    );
}

const styles = StyleSheet.create({
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
    },
    menuText: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    divider: {
        height: BORDERS.width.thin,
        marginHorizontal: SPACING.lg,
    },
});
