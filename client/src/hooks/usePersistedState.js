import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { logError } from "../utils/helpers/logger";

export default function usePersistedState(key, initialValue) {
    const [value, setValue] = useState(initialValue);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        SecureStore.getItemAsync(key)
            .then((storedValue) => {
                if (storedValue !== null) {
                    setValue(JSON.parse(storedValue));
                }
            })
            .catch((error) => {
                logError(error);
            })
            .finally(() => {
                setIsLoaded(true);
            });
    }, [key]);

    useEffect(() => {
        if (!isLoaded) return;

        SecureStore.setItemAsync(key, JSON.stringify(value)).catch((error) => {
            logError(error);
        });
    }, [key, value, isLoaded]);

    return [value, setValue, isLoaded];
}
