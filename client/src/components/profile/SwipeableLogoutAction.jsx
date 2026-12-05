import { Pressable, StyleSheet, Text } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../../theme";

export default function SwipeableLogoutAction({ progress, handlePress }) {
    const { theme } = useThemeContext();

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
    }));

    return (
        <Animated.View
            style={[
                styles.container,
                animatedStyle,
                { backgroundColor: theme.colors.error },
            ]}
        >
            <Pressable style={styles.content} onPress={handlePress}>
                <Text style={[styles.text, { color: theme.colors.white }]}>Logout</Text>
            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginLeft: SPACING.sm,
        overflow: "hidden",
    },
    content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
});
