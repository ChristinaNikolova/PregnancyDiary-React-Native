import { useContext } from "react";
import { errorMessages } from "../../utils/constants/global";
import { ThemeContext } from "./ThemeContext";

export default function useThemeContext() {
    const theme = useContext(ThemeContext);

    if (!theme) {
        throw new Error(errorMessages.NO_CONTEXT);
    }

    return theme;
}
