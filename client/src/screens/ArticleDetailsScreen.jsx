import { useEffect, useRef, useState } from "react";
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import {
    GestureDetector,
    useExclusiveGestures,
    useNativeGesture,
} from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import ArticleDetailsHeader from "../components/blog/ArticleDetailsHeader";
import ArticleImage from "../components/blog/ArticleImage";
import CustomAlert from "../components/shared/CustomAlert";
import Icon from "../components/shared/Icon";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import NavigationHeader from "../components/shared/NavigationHeader";
import PressableIcon from "../components/shared/PressableIcon";
import PressableTag from "../components/shared/PressableTag";
import SwipeHint from "../components/shared/SwipeHint";
import useAuthContext from "../contexts/auth/useAuthContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import useAlert from "../hooks/useAlert";
import useClipboard from "../hooks/useClipboard";
import useDelayedLoading from "../hooks/useDelayedLoading";
import useFetch from "../hooks/useFetch";
import useSwipeNavigation from "../hooks/useSwipeNavigation";
import { ROUTES } from "../navigation/routes";
import { SIZES, SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";
import { triggerHaptic } from "../utils/native-helpers/haptics";

export default function ArticleDetails({ navigation, route }) {
    const articleIds = route.params.articleIds;
    const { theme } = useThemeContext();
    const { user } = useAuthContext();
    const { copyToClipboard, isCopied } = useClipboard();

    const [articleId, setArticleId] = useState(route.params.id);
    const [isChangingArticle, setIsChangingArticle] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const isLikingRef = useRef(false);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.ARTICLES}/${articleId}`;
    const {
        values: article,
        setValues: setArticle,
        execute,
        loading,
    } = useFetch(url);

    const showLoader = useDelayedLoading({ loading });

    useEffect(() => {
        if (!loading) {
            setIsChangingArticle(false);
        }
    }, [loading]);

    const handleArticleChange = (targetId) => {
        if (isChangingArticle || !targetId || isLikingRef.current) return;

        setIsChangingArticle(true);
        setArticleId(targetId);
    };

    const swipeGesture = useSwipeNavigation({
        ids: articleIds,
        currentId: articleId,
        isChanging: isChangingArticle,
        onChange: handleArticleChange,
    });

    const nativeGesture = useNativeGesture({});
    const composedGesture = useExclusiveGestures(swipeGesture, nativeGesture);

    const handleLike = async () => {
        if (loading || isLikingRef.current || !article) return false;

        isLikingRef.current = true;
        const currentArticle = article;

        try {
            const result = await execute(url, httpMethods.POST, {});
            setArticle({
                ...currentArticle,
                likes: result.likes,
                likesCount: result.likes.length,
            });

            return true;
        } catch (error) {
            logError(error);
            return false;
        } finally {
            isLikingRef.current = false;
        }
    };

    const handleDoubleTap = async () => {
        triggerHaptic();
        if (loading || isLikingRef.current) return false;

        return await handleLike();
    };

    const handleCopy = () => {
        if (!Array.isArray(article?.content)) return;
        copyToClipboard(article.content.join("\n\n"));
    };

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await execute(url, httpMethods.GET);
        } catch (error) {
            showAlert({
                message: error.message,
            });
        } finally {
            setRefreshing(false);
        }
    };

    const handlePress = () => {
        navigation.popTo(ROUTES.MAIN_NAVIGATOR, {
            screen: ROUTES.BLOG_TAB,
            params: {
                screen: ROUTES.BLOG,
                params: {
                    categoryId: article?.categoryId,
                },
            },
        });
    };

    const currentIndex = articleIds.indexOf(articleId);
    const isLiked = article?.likes?.includes(user?.id) ?? false;

    return (
        <SafeAreaView
            style={[styles.screen, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <View style={styles.navigationHeader}>
                <NavigationHeader
                    rightComponent={
                        <ArticleDetailsHeader
                            title={article?.title}
                            isFavourite={isLiked}
                            loading={loading}
                            handleLike={handleLike}
                        />
                    }
                />
            </View>
            <GestureDetector gesture={composedGesture}>
                <ScrollView
                    style={[styles.screen, { backgroundColor: theme.colors.background }]}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={handleRefresh}
                            colors={[theme.colors.primary]}
                            tintColor={theme.colors.primary}
                        />
                    }
                >
                    <ArticleImage
                        picture={article?.picture}
                        isLiked={isLiked}
                        onDoubleTap={handleDoubleTap}
                        simultaneousWith={[nativeGesture, swipeGesture]}
                    />
                    <SwipeHint
                        text="← Swipe to explore more articles →"
                        current={currentIndex + 1}
                        length={articleIds.length}
                    />
                    <View style={styles.content}>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            {article?.title}
                        </Text>
                        <View style={styles.metaContainer}>
                            <PressableTag
                                tagText={article?.category}
                                handlePress={handlePress}
                            />
                            <View style={styles.createdAt}>
                                <Text
                                    style={[
                                        styles.createdAtText,
                                        { color: theme.colors.textSecondary },
                                    ]}
                                >
                                    {article?.createdAt}
                                </Text>
                            </View>
                            <View style={styles.likesContainer}>
                                <Icon
                                    name="heart"
                                    color={theme.colors.primary}
                                    size={SIZES.iconMedium}
                                />
                                <Text style={[styles.likesCount, { color: theme.colors.text }]}>
                                    {article?.likesCount}
                                </Text>
                                <Text
                                    style={[
                                        styles.likesLabel,
                                        { color: theme.colors.textSecondary },
                                    ]}
                                >
                                    likes
                                </Text>
                            </View>
                            <PressableIcon
                                iconName={isCopied ? "checkmark" : "copy-outline"}
                                handlePress={handleCopy}
                            />
                        </View>
                        <View style={styles.articleContent}>
                            {article?.content?.map((paragraph, index) => (
                                <Text
                                    key={index}
                                    style={[styles.paragraph, { color: theme.colors.text }]}
                                >
                                    {paragraph}
                                </Text>
                            ))}
                        </View>
                    </View>
                </ScrollView>
            </GestureDetector>
            {showLoader && <ListActivityIndicator overlay />}
            <CustomAlert {...alert} onClose={hideAlert} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingBottom: SPACING.xxxl,
    },
    navigationHeader: {
        paddingHorizontal: SPACING.md,
    },
    content: {
        paddingHorizontal: SPACING.xl,
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.huge,
    },
    title: {
        marginBottom: SPACING.xl,
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.title,
        lineHeight: TYPOGRAPHY.lineHeight.xxl,
    },
    metaContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        alignContent: "center",
        gap: SPACING.sm,
        marginBottom: SPACING.xxl,
    },
    createdAt: {
        marginLeft: SPACING.xs,
    },
    createdAtText: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    likesContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.xs,
        marginBottom: SPACING.xxl,
    },
    likesCount: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    likesLabel: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    articleContent: {
        gap: SPACING.lg,
    },
    paragraph: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.md,
    },
});
