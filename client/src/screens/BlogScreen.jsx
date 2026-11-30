import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import ArticleCategories from "../components/blog/ArticleCategories";
import ArticleSearch from "../components/blog/ArticleSearch";
import ArticlesList from "../components/blog/ArticlesList";
import ClearButton from "../components/shared/ClearButton";
import useThemeContext from "../contexts/theme/useThemeContext";
import { SPACING } from "../theme";

// TODO Scroll Content
export default function BlogScreen({ navigation, route }) {
    const { theme } = useThemeContext();

    const categoryId = route.params?.categoryId;
    const isUserFavourites = route.params?.showFavourites ?? false;

    const [searchQuery, setSearchQuery] = useState("");
    const [pressedTagId, setPressedTagId] = useState(categoryId || "");
    const [showFavourites, setShowFavourites] = useState(false);

    useEffect(() => {
        if (categoryId) {
            setPressedTagId(categoryId);
        }
    }, [categoryId]);

    useEffect(() => {
        setShowFavourites(isUserFavourites);
    }, [isUserFavourites]);

    const handleSearch = (text) => {
        setSearchQuery(text);
    };

    const handlePress = (id) => {
        setPressedTagId((prev) => (prev !== id ? id : ""));
    };

    const handleClearFavourites = () => {
        setShowFavourites(false);
        navigation.setParams({ showFavourites: false });
    };

    return (
        <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
            <ArticleSearch
                searchQuery={searchQuery}
                handleSearch={handleSearch}
                placeholder="Search articles..."
            />
            <ArticleCategories selectedId={pressedTagId} handlePress={handlePress} />
            {showFavourites && <ClearButton handlePress={handleClearFavourites} />}
            <ArticlesList
                searchQuery={searchQuery}
                pressedTagId={pressedTagId}
                isFavourite={showFavourites}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.xxl,
    },
});
