import { useCallback, useState } from "react";

export default function useAlert() {
    const [alert, setAlert] = useState({
        visible: false,
        type: "error",
        title: "Oops!",
        message: "",
    });

    const showAlert = useCallback(
        ({ type = "error", title = "Oops!", message }) => {
            setAlert({
                visible: true,
                type,
                title,
                message,
            });
        },
        [],
    );

    const hideAlert = useCallback(() => {
        setAlert((prev) => ({
            ...prev,
            visible: false,
        }));
    }, []);

    return {
        alert,
        showAlert,
        hideAlert,
    };
}
