import { useContext } from "react";
import { errorMessages } from "../../utils/constants/global";
import { AuthContext } from "./AuthContext";

export default function useAuthContext() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(errorMessages.NO_CONTEXT);
    }

    return context;
}
