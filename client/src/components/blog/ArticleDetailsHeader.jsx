import { StyleSheet, View } from "react-native";
import { SPACING } from "../../theme";
import { triggerShare } from "../../utils/native-helpers/share";
import PressableIcon from "../shared/PressableIcon";

export default function ArticleDetailsHeader({
    title,
    isFavourite = false,
    handleLike,
    loading = false,
}) {
    const handleShare = () => {
        triggerShare(title);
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
