import { ActivityIndicator, StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";

export default function ListActivityIndicator({ size = "large" }) {
    const { theme } = useThemeContext();

    return (
        <View style={styles.loading}>
            <ActivityIndicator size={size} color={theme.colors.primary} />
        </View>
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
