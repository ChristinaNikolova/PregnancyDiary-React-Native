import { ActivityIndicator, Pressable } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { EFFECTS } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "./Icon";

export default function PressableIcon({
    iconName,
    iconSize,
    iconColor,
    loading = false,
    handlePress,
}) {
    const { theme } = useThemeContext();

    const handleHapticsPress = () => {
        if (loading) return;
        triggerHaptic();
        handlePress?.();
    };

    return (
        <Pressable
            disabled={loading}
            style={({ pressed }) => [
                pressed &&
                !loading && {
                    opacity: EFFECTS.opacity,
                    transform: [{ scale: EFFECTS.scale }],
                },
            ]}
            onPress={handleHapticsPress}
        >
            {loading ? (
                <ActivityIndicator color={iconColor ?? theme.colors.text} />
            ) : (
                <Icon name={iconName} size={iconSize} color={iconColor} />
            )}
        </Pressable>
    );
}
