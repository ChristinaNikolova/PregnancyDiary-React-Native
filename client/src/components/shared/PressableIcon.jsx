import { Pressable } from "react-native";
import { EFFECTS } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "./Icon";

export default function PressableIcon({
    iconName,
    iconSize,
    iconColor,
    handlePress,
}) {
    const handleHapticsPress = () => {
        triggerHaptic();
        handlePress?.();
    };

    return (
        <Pressable
            style={({ pressed }) => [
                pressed && {
                    opacity: EFFECTS.opacity,
                    transform: [{ scale: EFFECTS.scale }],
                },
            ]}
            onPress={handleHapticsPress}
        >
            <Icon name={iconName} size={iconSize} color={iconColor} />
        </Pressable>
    );
}
