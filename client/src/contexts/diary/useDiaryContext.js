import { useContext } from "react";
import { errorMessages } from "../../utils/constants/global";
import DiaryContext from "./DiaryContext";

export default function useDiaryContext() {
    const context = useContext(DiaryContext);

    if (!context) {
        throw new Error(errorMessages.NO_CONTEXT);
    }

    return context;
}
