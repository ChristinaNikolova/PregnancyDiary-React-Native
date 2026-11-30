import {
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SPACING } from "../../theme";
import ListActivityIndicator from "../shared/ListActivityIndicator";

export default function FormWrapper({ children, loading = false }) {
    const { isDarkMode } = useThemeContext();

    const backgroundImage = isDarkMode
        ? require("../../assets/images/background-dark.png")
        : require("../../assets/images/background.png");

    return (
        <View style={styles.root}>
            <ImageBackground
                source={backgroundImage}
                style={styles.background}
                resizeMode="cover"
            >
                <KeyboardAvoidingView
                    style={styles.keyboardView}
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        automaticallyAdjustKeyboardInsets
                    >
                        <View style={styles.container}>{children}</View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
            {loading && <ListActivityIndicator overlay />}
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    background: {
        flex: 1,
        width: "100%",
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
    },
    container: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.xxxl,
    },
});
