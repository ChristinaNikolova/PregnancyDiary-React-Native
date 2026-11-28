import useThemeContext from "../../contexts/theme/useThemeContext";
import { StyleSheet, Text, View } from "react-native";
import { SPACING, TYPOGRAPHY } from "../../theme";

export default function SwipeHint({ text, current, length }) {
    const { theme } = useThemeContext();

    return (
        <View style={styles.container}>
            <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                {text}
            </Text>
            <Text style={[styles.indicator, { color: theme.colors.primary }]}>
                {current} of {length}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        gap: SPACING.xs,
        paddingTop: SPACING.md,
    },
    text: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    indicator: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
