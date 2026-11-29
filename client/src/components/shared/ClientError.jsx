import { StyleSheet, Text } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../../theme";

export default function ClientError({ error }) {
    const { theme } = useThemeContext();

    return (
        <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
    );
}

const styles = StyleSheet.create({
    error: {
        marginTop: SPACING.xs,
        marginLeft: SPACING.sm,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
