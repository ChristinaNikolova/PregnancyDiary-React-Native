import { StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING } from "../../theme";
import PressableIcon from "../shared/PressableIcon";

export default function EditRoundButton({
    iconName,
    iconSize,
    iconColor,
    handlePress,
}) {
    const { theme } = useThemeContext();

    return (
        <View style={[styles.button, { backgroundColor: theme.colors.primary }]}>
            <PressableIcon
                iconName={iconName}
                iconSize={iconSize}
                iconColor={iconColor}
                handlePress={handlePress}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        right: SPACING.xs,
        bottom: SPACING.xs,
        width: SPACING.xxxl,
        height: SPACING.xxxl,
        borderRadius: BORDERS.radius.round,
    },
});
