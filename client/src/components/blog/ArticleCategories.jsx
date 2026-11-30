import { ScrollView, StyleSheet } from "react-native";
import useFetch from "../../hooks/useFetch";
import { SPACING } from "../../theme";
import { apiPaths } from "../../utils/constants/api";
import PressableTag from "../shared/PressableTag";

export default function ArticleCategories({ selectedId, handlePress }) {
    const { values: categories } = useFetch(`${apiPaths.CATEGORIES}`);

    return (
        <ScrollView
            horizontal
            style={styles.screen}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {(categories ?? []).map((c) => (
                <PressableTag
                    key={c.id}
                    tagText={c.name}
                    selected={selectedId === c.id}
                    handlePress={() => handlePress(c.id)}
                />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flexGrow: 0,
        marginTop: SPACING.lg,
    },
    container: {
        gap: SPACING.sm,
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.lg,
    },
});
