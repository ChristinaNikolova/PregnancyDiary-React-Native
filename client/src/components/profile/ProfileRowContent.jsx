import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../../theme";
import Icon from "../shared/Icon";

export default function ProfileRowContent({
    title,
    iconName,
    iconSize,
    iconColor,
    textColor,
}) {
    const { theme } = useThemeContext();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Icon name={iconName} size={iconSize} color={iconColor} />
                <Text style={[styles.text, { color: textColor ?? theme.colors.text }]}>
                    {title}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: 58,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
    },
    text: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
});
