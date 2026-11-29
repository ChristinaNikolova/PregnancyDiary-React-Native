import { FlatList, StyleSheet, Text, View } from "react-native";
import MomentCard from "../components/MomentCard";
import useThemeContext from "../contexts/theme/useThemeContext";
import { SPACING, TYPOGRAPHY } from "../theme";

export default function MomentsScreen() {
    const { theme } = useThemeContext();

    return (
        <View
            style={[styles.container, { backgroundColor: theme.colors.background }]}
        >
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    My Moments ♡
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                    Your special pregnancy memories
                </Text>
            </View>
            <FlatList
                data={[]}
                renderItem={({ item }) => <MomentCard moment={item} />}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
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
    list: {
        gap: SPACING.md,
        paddingBottom: SPACING.md,
    },
});
