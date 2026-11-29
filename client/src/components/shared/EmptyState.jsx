import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { TYPOGRAPHY } from "../../theme";

export default function EmptyState({ text }) {
    const { theme } = useThemeContext();

    return (
        <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
    },
    emptyText: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.md,
        textAlign: "center",
    },
});
