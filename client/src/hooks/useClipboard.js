import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";

export default function useClipboard() {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!isCopied) return;

        const timeout = setTimeout(() => {
            setIsCopied(false);
        }, 1500);

        return () => clearTimeout(timeout);
    }, [isCopied]);

    const copyToClipboard = async (content) => {
        try {
            await Clipboard.setStringAsync(content);
            setIsCopied(true);
        } catch (error) {
            console.error("Failed to copy to clipboard:", error);
        }
    };

    return { copyToClipboard, isCopied };
}
