import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

export default function useNetInfo() {
    const [netInfo, setNetInfo] = useState(null);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setNetInfo(state);
        });

        return unsubscribe;
    }, []);

    return {
        isOffline:
            netInfo?.isConnected === false || netInfo?.isInternetReachable === false,
    };
}
