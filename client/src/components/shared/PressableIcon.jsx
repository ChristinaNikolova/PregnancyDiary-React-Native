import { ActivityIndicator, Pressable } from "react-native";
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
                <ActivityIndicator color={iconColor} />
            ) : (
                <Icon name={iconName} size={iconSize} color={iconColor} />
            )}
        </Pressable>
    );
}
