import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING, TYPOGRAPHY } from "../../theme";

export default function Tag({ text, selected = false }) {
    const { theme } = useThemeContext();

    return (
        <View
            style={[
                styles.tagWrapper,
                {
                    backgroundColor: selected
                        ? theme.colors.primary
                        : theme.colors.secondary,
                },
            ]}
        >
            <Text
                style={[
                    styles.tagText,
                    { color: selected ? theme.colors.white : theme.colors.text },
                ]}
            >
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    tagWrapper: {
        alignSelf: "flex-start",
        justifyContent: "center",
        minHeight: 32,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: BORDERS.radius.xxl,
    },
    tagText: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
});
