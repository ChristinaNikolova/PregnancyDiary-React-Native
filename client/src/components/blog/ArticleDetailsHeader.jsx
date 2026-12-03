import { StyleSheet, View } from "react-native";
import useFetch from "../../hooks/useFetch";
import { SPACING } from "../../theme";
import { apiPaths } from "../../utils/constants/api";
import { httpMethods } from "../../utils/constants/global";
import { logError } from "../../utils/helpers/logger";
import { triggerShare } from "../../utils/native-helpers/share";
import PressableIcon from "../shared/PressableIcon";

export default function ArticleDetailsHeader({
    id,
    title,
    isFavourite = false,
    handleLikePress,
}) {
    const { execute, loading } = useFetch();

    const handleShare = () => {
        triggerShare(id, title);
        // TODO add share logic here
        // TODO add correct url after deploy
    };

    const handleLike = async () => {
        if (loading) return;

        try {
            const result = await execute(
                `${apiPaths.ARTICLES}/${id}`,
                httpMethods.POST,
                {},
            );
            handleLikePress(result);
        } catch (error) {
            logError(error);
        }
    };

    return (
        <View style={styles.screen}>
            <PressableIcon
                handlePress={handleLike}
                iconName={isFavourite ? "heart" : "heart-outline"}
                loading={loading}
            />
            <PressableIcon handlePress={handleShare} iconName="share-outline" />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flexDirection: "row",
        justifyContent: "center",
        gap: SPACING.xl,
    },
});
