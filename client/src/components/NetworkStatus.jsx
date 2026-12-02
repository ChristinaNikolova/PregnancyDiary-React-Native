import { StyleSheet, View } from "react-native";
import useNetInfo from "../hooks/useNetInfo";
import OfflineScreen from "../screens/OfflineSceen";

export default function NetworkStatus({ children }) {
    const { isOffline } = useNetInfo();

    return (
        <View style={styles.container}>
            {children}
            {isOffline && <OfflineScreen />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
