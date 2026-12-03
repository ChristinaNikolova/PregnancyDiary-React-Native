import { Pressable, StyleSheet } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SIZES } from "../../theme";
import { hitSlop } from "../../utils/constants/global";
import Icon from "../shared/Icon";

export default function FormPasswordIconInput({ showPassword, handlePress }) {
    const { theme } = useThemeContext();

    return (
        <Pressable
            onPress={handlePress}
            hitSlop={hitSlop.DEFAULT}
            style={styles.passwordToggle}
        >
            <Icon
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={SIZES.iconMedium}
                color={theme.colors.textSecondary}
            />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    passwordToggle: {
        alignItems: "center",
        justifyContent: "center",
        width: 44,
        height: 44,
    },
});
