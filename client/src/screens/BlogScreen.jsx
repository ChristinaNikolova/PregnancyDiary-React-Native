import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ArticleCategories from "../components/blog/ArticleCategories";
import ArticlesList from "../components/blog/ArticlesList";
import ClearButton from "../components/shared/ClearButton";
import SearchInput from "../components/shared/SearchInput";
import useThemeContext from "../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../theme";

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
        <SafeAreaView
            style={[styles.screen, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.text }]}>Blog</Text>
            </View>
            <SearchInput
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
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    header: {
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xxl,
    },
});
