import { useCallback, useEffect } from "react";
import useFetch from "../../hooks/useFetch";
import { apiPaths } from "../../utils/constants/api";
import { httpMethods } from "../../utils/constants/global";
import { logError } from "../../utils/helpers/logger";
import useAuthContext from "../auth/useAuthContext";
import DiaryContext from "./DiaryContext";

export default function DiaryProvider({ children }) {
    const { isAuthenticated, isLoaded } = useAuthContext();

    const url = `${apiPaths.DIARIES}/active`;

    const {
        values: diary,
        setValues: setDiary,
        loading,
        serverError,
        execute,
    } = useFetch();

    const refreshDiary = useCallback(async () => {
        try {
            return await execute(url, httpMethods.GET);
        } catch (error) {
            logError(error);
            throw error;
        }
    }, [execute, url]);

    useEffect(() => {
        if (!isLoaded) return;

        if (isAuthenticated) {
            refreshDiary().catch(() => { });
        } else {
            setDiary(null);
        }
    }, [isLoaded, isAuthenticated, refreshDiary, setDiary]);

    const hasDiary = Boolean(diary && Object.keys(diary).length > 0);

    const value = {
        diary,
        hasDiary,
        loading,
        serverError,
        refreshDiary,
        setDiary,
    };

    return (
        <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>
    );
}
