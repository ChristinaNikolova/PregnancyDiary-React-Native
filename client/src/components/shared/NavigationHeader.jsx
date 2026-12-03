import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import PressableIcon from "./PressableIcon";

export default function NavigationHeader({ text, rightComponent }) {
    const { theme } = useThemeContext();
    const navigation = useNavigation();

    return (
        <View style={styles.header}>
            <PressableIcon
                iconName="chevron-back"
                iconSize={SIZES.iconDefault}
                iconColor={theme.colors.primary}
                handlePress={() => navigation.goBack()}
            />
            {text ? (
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
                    {text}
                </Text>
            ) : (
                <View style={styles.headerSpacer} />
            )}
            {rightComponent ?? <View style={styles.headerSpacer} />}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: SPACING.sm,
        marginBottom: SPACING.xs,
    },
    headerTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.lg,
    },
    headerSpacer: {
        width: SIZES.iconDefault,
    },
});
