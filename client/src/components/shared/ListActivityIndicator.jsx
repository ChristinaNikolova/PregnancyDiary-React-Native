import { ActivityIndicator, Modal, StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";

export default function ListActivityIndicator({
    size = "large",
    overlay = false,
}) {
    const { theme } = useThemeContext();

    const indicator = (
        <View
            style={[
                styles.loading,
                overlay && {
                    backgroundColor: `${theme.colors.background}CC`,
                },
            ]}
        >
            <ActivityIndicator size={size} color={theme.colors.primary} />
        </View>
    );

    if (overlay) {
        return (
            <Modal
                visible
                transparent
                statusBarTranslucent
                animationType="none"
                onRequestClose={() => { }}
            >
                {indicator}
            </Modal>
        );
    }

    return indicator;
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
