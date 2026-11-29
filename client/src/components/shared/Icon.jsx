import Ionicons from "@react-native-vector-icons/ionicons";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { SIZES } from "../../theme";

export default function Icon({ name, size = SIZES.iconDefault, color }) {
    const { theme } = useThemeContext();

    return (
        <Ionicons name={name} size={size} color={color ?? theme.colors.text} />
    );
}
