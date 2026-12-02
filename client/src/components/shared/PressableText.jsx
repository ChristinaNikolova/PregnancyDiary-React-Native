import { useNavigation } from "@react-navigation/native";
import { Pressable, StyleSheet, Text } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../../theme";

export default function PressableText({ text = "Go back" }) {
    const { theme } = useThemeContext();
    const navigation = useNavigation();

    return (
        <Pressable onPress={() => navigation.goBack()}>
            <Text style={[styles.backText, { color: theme.colors.primary }]}>
                {text}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    backText: {
        marginTop: SPACING.md,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        textAlign: "center",
    },
});
