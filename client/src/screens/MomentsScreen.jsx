import { useMemo, useState } from "react";
import {
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";
import ArticleSearch from "../components/blog/ArticleSearch";
import MomentCard from "../components/MomentCard";
import EmptyState from "../components/shared/EmptyState";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import useThemeContext from "../contexts/theme/useThemeContext";
import useFetch from "../hooks/useFetch";
import { SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { errorMessagesNoItems, httpMethods } from "../utils/constants/global";
import { triggerHaptic } from "../utils/native-helpers/haptics";

// todo sort by date asc/desc
// todo swipe
// todo details view
// todo clipboard
export default function MomentsScreen({ route, navigation }) {
    const diaryId = route.params.diaryId;

    const { theme } = useThemeContext();

    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const url = `${apiPaths.DIARIES}/${diaryId}/moments`;
    const { values: moments, execute, loading } = useFetch(url);

    const filteredMoments = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return (moments ?? []).filter((moment) =>
            moment.title.toLowerCase().includes(query),
        );
    }, [moments, searchQuery]);

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await execute(url);
        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setRefreshing(false);
        }
    };

    const handleSearch = (text) => {
        setSearchQuery(text);
    };

    const handleEdit = (id) => {
        triggerHaptic();
        navigation.navigate("MomentForm", {
            moment: moments.find((m) => m.id === id),
            mode: "update",
        });
    };

    const handleDelete = async (id) => {
        triggerHaptic();
        await execute(`${apiPaths.MOMENTS}/${id}`, httpMethods.DELETE);
        await execute(url);
    };
    // todo const articleIds = filteredArticles.map((article) => article.id);

    return (
        <View
            style={[styles.container, { backgroundColor: theme.colors.background }]}
        >
            <FlatList
                data={filteredMoments ?? []}
                renderItem={({ item }) => (
                    <MomentCard
                        id={item.id}
                        title={item.title}
                        content={item.content}
                        date={item.date}
                        picture={item.picture}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                    />
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={[theme.colors.primary]}
                        tintColor={theme.colors.primary}
                    />
                }
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            My Moments ♡
                        </Text>
                        <Text
                            style={[styles.subtitle, { color: theme.colors.textSecondary }]}
                        >
                            Your special pregnancy memories
                        </Text>
                        <ArticleSearch
                            searchQuery={searchQuery}
                            handleSearch={handleSearch}
                            placeholder="Search moments..."
                        />
                    </View>
                }
                ListEmptyComponent={
                    <EmptyState text={errorMessagesNoItems.NO_MOMENTS} />
                }
            />
            {loading && <ListActivityIndicator overlay />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SPACING.md,
    },
    header: {
        alignItems: "center",
        gap: SPACING.sm,
        marginTop: SPACING.lg,
        marginBottom: SPACING.lg,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
    },
    subtitle: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    content: {
        gap: SPACING.md,
        paddingBottom: SPACING.md,
    },
});
