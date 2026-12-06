import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useMemo, useRef, useState } from "react";
import { FlatList, RefreshControl, StyleSheet } from "react-native";
import useAuthContext from "../../contexts/auth/useAuthContext";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useAlert from "../../hooks/useAlert";
import useFetch from "../../hooks/useFetch";
import { SPACING } from "../../theme";
import { apiPaths } from "../../utils/constants/api";
import {
    errorMessagesNoItems,
    httpMethods,
} from "../../utils/constants/global";
import CustomAlert from "../shared/CustomAlert";
import EmptyState from "../shared/EmptyState";
import ListActivityIndicator from "../shared/ListActivityIndicator";
import ArticleCard from "./ArticleCard";

export default function ArticlesList({
    searchQuery = "",
    pressedTagId = "",
    isFavourite = false,
    limit = null,
    scrollEnabled = true,
}) {
    const { theme } = useThemeContext();

    const [refreshing, setRefreshing] = useState(false);
    const isFirstFocus = useRef(true);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = limit ? `${apiPaths.ARTICLES}?limit=${limit}` : apiPaths.ARTICLES;

    const { values: articles, execute, loading } = useFetch(url);
    const { user } = useAuthContext();

    const fetchArticles = useCallback(async () => {
        await execute(url, httpMethods.GET);
    }, [execute, url]);

    useFocusEffect(
        useCallback(() => {
            if (isFirstFocus.current) {
                isFirstFocus.current = false;
                return;
            }

            fetchArticles().catch((error) => {
                showAlert({
                    message: error.message,
                });
            });
        }, [fetchArticles]),
    );

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await fetchArticles();
        } catch (error) {
            showAlert({
                message: error.message,
            });
        } finally {
            setRefreshing(false);
        }
    };

    const filteredArticles = useMemo(() => {
        return (articles ?? []).filter((a) => {
            const matchesSearch = a.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

            const matchesCategory = !pressedTagId || a.categoryId === pressedTagId;

            const favourites = !isFavourite || a.likes?.includes(user?.id);

            return matchesSearch && matchesCategory && favourites;
        });
    }, [articles, searchQuery, pressedTagId, isFavourite, user?.id]);

    if (loading && !articles?.length) {
        return (
            <>
                <ListActivityIndicator />
                <CustomAlert {...alert} onClose={hideAlert} />
            </>
        );
    }

    if (!filteredArticles?.length) {
        return (
            <>
                <EmptyState text={errorMessagesNoItems.NO_ARTICLES} />
                <CustomAlert {...alert} onClose={hideAlert} />
            </>
        );
    }

    const articleIds = filteredArticles.map((article) => article.id);

    return (
        <>
            <FlatList
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={[theme.colors.primary]}
                        tintColor={theme.colors.primary}
                    />
                }
                data={filteredArticles}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.screen}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                scrollEnabled={scrollEnabled}
                renderItem={({ item }) => (
                    <ArticleCard
                        id={item.id}
                        title={item.title}
                        picture={item.picture}
                        articleIds={articleIds}
                    />
                )}
            />
            <CustomAlert {...alert} onClose={hideAlert} />
        </>
    );
}

const styles = StyleSheet.create({
    screen: {
        paddingBottom: SPACING.md,
    },
});
