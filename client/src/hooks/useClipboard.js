import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";

const TIMEOUT = 1500;

export default function useClipboard() {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!isCopied) return;

        const timeout = setTimeout(() => {
            setIsCopied(false);
        }, TIMEOUT);

        return () => clearTimeout(timeout);
    }, [isCopied]);

    const copyToClipboard = async (content) => {
        try {
            await Clipboard.setStringAsync(content);
            setIsCopied(true);
        } catch (error) {
            console.error("Error", error);
        }
    };

    return { copyToClipboard, isCopied };
}
