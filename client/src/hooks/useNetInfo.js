import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

export default function useNetInfo() {
    const [isOffline, setIsOffline] = useState(false);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setIsOffline(state.isConnected === false);
        });

        return unsubscribe;
    }, []);

    return { isOffline };
}
