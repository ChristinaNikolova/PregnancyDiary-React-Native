import { useNavigation } from "@react-navigation/native";
import { memo } from "react";
import { Image, Pressable, StyleSheet, Text } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { ROUTES } from "../../navigation/routes";
import { BORDERS, EFFECTS, SPACING, TYPOGRAPHY } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "../shared/Icon";

function ArticleCard({ id, title, picture, articleIds }) {
    const { theme } = useThemeContext();
    const navigation = useNavigation();

    const handlePress = () => {
        triggerHaptic();
        navigation.navigate(ROUTES.ARTICLE_DETAILS, {
            id,
            articleIds,
        });
    };

    return (
        <Pressable
            style={({ pressed }) => [
                styles.container,
                { borderBottomColor: theme.colors.border },
                pressed && { opacity: EFFECTS.opacity },
            ]}
            onPress={handlePress}
        >
            <Image
                source={{ uri: picture }}
                style={[styles.picture, { backgroundColor: theme.colors.background }]}
            />
            <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
            <Icon name="chevron-forward-outline" />
        </Pressable>
    );
}

export default memo(ArticleCard);

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.lg,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        borderBottomWidth: BORDERS.width.thin,
    },
    picture: {
        width: 76,
        height: 76,
        borderRadius: BORDERS.radius.lg,
    },
    title: {
        flex: 1,
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
    },
});
