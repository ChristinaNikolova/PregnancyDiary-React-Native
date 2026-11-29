import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING, TYPOGRAPHY } from "../../theme";
import PressableIcon from "./PressableIcon";

export default function ClearButton({ handlePress }) {
    const { theme } = useThemeContext();

    return (
        <View style={[styles.row, { borderColor: theme.colors.border }]}>
            <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
                Favourite articles
            </Text>
            <PressableIcon
                iconName="close-circle-outline"
                handlePress={handlePress}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "center",
        gap: SPACING.sm,
        marginBottom: SPACING.xl,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.round,
    },
    text: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    clearButton: {
        marginLeft: SPACING.xs,
        padding: SPACING.xs,
    },
});
