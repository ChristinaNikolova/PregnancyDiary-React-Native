import { Pressable, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, EFFECTS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "./Icon";

export default function ShortcutIcon({ title, iconName, handlePress }) {
    const { theme } = useThemeContext();

    const handleHapticsPress = () => {
        triggerHaptic();
        handlePress?.();
    };
    return (
        <Pressable
            style={({ pressed }) => [
                styles.shortcut,
                pressed && {
                    opacity: EFFECTS.opacity,
                    transform: [{ scale: EFFECTS.scale }],
                },
            ]}
            onPress={handleHapticsPress}
        >
            <View
                style={[
                    styles.shortcutIconContainer,
                    { backgroundColor: theme.colors.secondary },
                ]}
            >
                <Icon
                    name={iconName}
                    size={SIZES.iconXLarge}
                    color={theme.colors.brown}
                />
            </View>
            <Text style={[styles.shortcutTitle, { color: theme.colors.text }]}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    shortcut: {
        flex: 1,
        alignItems: "center",
    },
    shortcutIconContainer: {
        justifyContent: "center",
        alignItems: "center",
        width: 80,
        height: 80,
        marginBottom: SPACING.sm,
        borderRadius: BORDERS.radius.xxl,
    },
    shortcutTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
        textAlign: "center",
    },
});
