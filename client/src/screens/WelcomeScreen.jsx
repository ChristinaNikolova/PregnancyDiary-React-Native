import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    ImageBackground,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import PrimaryButton from "../components/shared/PrimaryButton";
import useThemeContext from "../contexts/theme/useThemeContext";
import { ROUTES } from "../navigation/routes";
import { SPACING, TYPOGRAPHY } from "../theme";
import { asyncStorageKeys, primaryButtonText } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";

export default function WelcomeScreen({ navigation }) {
    const { theme, isDarkMode } = useThemeContext();
    const { height } = useWindowDimensions();

    const headerPaddingTop = height * 0.4;

    const backgroundImage = isDarkMode
        ? require("../assets/images/onboarding-dark.png")
        : require("../assets/images/onboarding.png");

    const handleStart = async () => {
        try {
            await AsyncStorage.setItem(asyncStorageKeys.WELCOME, "true");
            navigation.navigate(ROUTES.REGISTER);
        } catch (error) {
            logError(error);
        }
    };

    return (
        <ImageBackground
            source={backgroundImage}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={[styles.container, { paddingTop: headerPaddingTop }]}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        PregnancyDiary
                    </Text>
                    <Text style={[styles.subtitle, { color: theme.colors.text }]}>
                        A baby fills a place in your heart that you never knew was empty
                    </Text>
                </View>
                <View style={styles.footer}>
                    <PrimaryButton
                        buttonText={primaryButtonText.GET_STARTED}
                        handlePress={handleStart}
                    />
                </View>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: "100%",
    },
    container: {
        flex: 1,
        justifyContent: "space-between",
        paddingBottom: SPACING.huge,
    },
    header: {
        alignItems: "center",
    },
    title: {
        marginBottom: SPACING.xl,
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.title,
        lineHeight: TYPOGRAPHY.lineHeight.title,
        textAlign: "center",
    },
    subtitle: {
        paddingHorizontal: SPACING.huge,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.lg,
        textAlign: "center",
    },
    footer: {
        alignItems: "center",
        marginBottom: SPACING.huge,
    },
});
