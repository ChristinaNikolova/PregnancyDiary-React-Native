import { Image, StyleSheet, View } from "react-native";
import { GestureDetector, useTapGesture } from "react-native-gesture-handler";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SIZES } from "../../theme";
import Icon from "../shared/Icon";

export default function ArticleImage({
    picture,
    isLiked,
    onDoubleTap,
    simultaneousWith,
}) {
    const { theme } = useThemeContext();

    const heartScale = useSharedValue(0);
    const heartOpacity = useSharedValue(0);

    const heartAnimatedStyle = useAnimatedStyle(() => ({
        opacity: heartOpacity.value,
        transform: [{ scale: heartScale.value }],
    }));

    const animateLike = () => {
        heartScale.value = 0.3;
        heartOpacity.value = 0;

        heartScale.value = withSequence(
            withSpring(1),
            withDelay(400, withSpring(0.3)),
        );

        heartOpacity.value = withSequence(
            withTiming(1, { duration: 150 }),
            withDelay(400, withTiming(0, { duration: 200 })),
        );
    };

    const handleDoubleTap = async () => {
        const success = await onDoubleTap();

        if (success && !isLiked) {
            animateLike();
        }
    };

    const doubleTapGesture = useTapGesture({
        numberOfTaps: 2,
        maxDelay: 300,
        runOnJS: true,
        simultaneousWith,
        onActivate: handleDoubleTap,
    });

    return (
        <GestureDetector gesture={doubleTapGesture}>
            <View style={styles.container}>
                <Image source={{ uri: picture }} style={styles.picture} />
                <Animated.View
                    pointerEvents="none"
                    style={[styles.heartOverlay, heartAnimatedStyle]}
                >
                    <Icon
                        name="heart"
                        size={SIZES.iconScale}
                        color={theme.colors.white}
                    />
                </Animated.View>
            </View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "relative",
    },
    picture: {
        width: "100%",
        height: 230,
        objectFit: "cover",
    },
    heartOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: "center",
        justifyContent: "center",
    },
});
