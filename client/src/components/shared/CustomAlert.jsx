import { Modal, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import Icon from "./Icon";
import PrimaryButton from "./PrimaryButton";

export default function CustomAlert({
    visible,
    type = "error",
    title = "Oops!",
    message,
    buttonText = "Got it",
    onClose,
}) {
    const { theme } = useThemeContext();

    const isError = type === "error";

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View
                accessibilityViewIsModal
                style={[
                    styles.overlay,
                    { backgroundColor: theme.colors.greyBackground },
                ]}
            >
                <View
                    style={[styles.container, { backgroundColor: theme.colors.card }]}
                >
                    <Icon
                        name={isError ? "alert-circle" : "checkmark-circle"}
                        size={SIZES.iconHuge}
                        color={isError ? theme.colors.error : theme.colors.primary}
                    />
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        {title}
                    </Text>
                    <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
                        {message}
                    </Text>
                    <View style={styles.button}>
                        <PrimaryButton buttonText={buttonText} handlePress={onClose} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: SPACING.xl,
    },
    container: {
        alignItems: "center",
        gap: SPACING.md,
        width: "100%",
        maxWidth: 360,
        padding: SPACING.xl,
        borderRadius: BORDERS.radius.xl,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
        textAlign: "center",
    },
    message: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.lg,
        textAlign: "center",
    },
    button: {
        width: "100%",
        marginTop: SPACING.sm,
    },
});
