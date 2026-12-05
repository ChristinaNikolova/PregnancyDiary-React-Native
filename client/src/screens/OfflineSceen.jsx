import { ImageBackground, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../theme";

export default function OfflineScreen() {
    const { theme, isDarkMode } = useThemeContext();

    const backgroundImage = isDarkMode
        ? require("../assets/images/offline-dark.png")
        : require("../assets/images/offline.png");

    return (
        <ImageBackground
            source={backgroundImage}
            style={styles.container}
            resizeMode="cover"
        >
            <View style={styles.content}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    No internet connection
                </Text>
                <Text
                    style={[styles.description, { color: theme.colors.textSecondary }]}
                >
                    Please check your internet connection and try again.
                </Text>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
        alignItems: "center",
        justifyContent: "space-around",
    },
    content: {
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.xl,
        paddingHorizontal: SPACING.xl,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
        textAlign: "center",
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.md,
        textAlign: "center",
    },
});
