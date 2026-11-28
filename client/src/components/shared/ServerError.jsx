import useThemeContext from "../../contexts/theme/useThemeContext";
import { StyleSheet, View, Text } from "react-native";
import { BORDERS, SPACING, TYPOGRAPHY } from "../../theme";

export default function ServerError({ error }) {
    const { theme } = useThemeContext();

    return (
        <View
            style={[
                styles.errorContainer,
                {
                    backgroundColor: theme.colors.softError,
                    borderColor: theme.colors.error,
                },
            ]}
        >
            <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    errorContainer: {
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.md,
        padding: SPACING.md,
        marginTop: SPACING.sm,
        marginBottom: SPACING.md,
    },
    error: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
    },
});
