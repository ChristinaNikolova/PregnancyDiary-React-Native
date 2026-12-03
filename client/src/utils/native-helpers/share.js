import { Share } from "react-native";

export const triggerShare = async (title) => {
    await Share.share({
        title,
        message: title,
    });
};
