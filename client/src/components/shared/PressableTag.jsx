import { Pressable } from "react-native";
import { EFFECTS } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Tag from "./Tag";

export default function PressableTag({
    tagText,
    selected = false,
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
            <Tag text={tagText} selected={selected} />
        </Pressable>
    );
}
