import { useEffect, useState } from "react";

export default function useDelayedLoading({ loading, delay = 300 }) {
    const [showLoader, setShowLoader] = useState(false);

    useEffect(() => {
        if (!loading) {
            setShowLoader(false);
            return;
        }

        const timeout = setTimeout(() => {
            setShowLoader(true);
        }, delay);

        return () => clearTimeout(timeout);
    }, [loading, delay]);

    return showLoader;
}
