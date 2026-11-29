import { RefreshControl } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";

export default function RefreshControlWrapper({ refreshing, onRefresh }) {
    const { theme } = useThemeContext();

    return (
        <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
        />
    );
}
