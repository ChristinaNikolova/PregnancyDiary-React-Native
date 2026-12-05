import { StyleSheet, View } from "react-native";
import useNetInfo from "../hooks/useNetInfo";
import OfflineScreen from "../screens/OfflineSceen";

export default function NetworkStatus({ children }) {
    const { isOffline } = useNetInfo();

    return (
        <View style={styles.container}>
            {children}
            {isOffline && (
                <View style={styles.overlay}>
                    <OfflineScreen />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
        elevation: 999,
    },
});
