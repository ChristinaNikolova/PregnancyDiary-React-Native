import { StyleSheet, TextInput, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import Icon from "../shared/Icon";
// TODO UseMemo/UseCallback/useOptimistics/Reducer
// todo moments swipe -><-
export default function ArticleSearch({
    searchQuery,
    handleSearch,
    placeholder,
}) {
    const { theme } = useThemeContext();

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                },
            ]}
        >
            <Icon
                iconName="search-outline"
                iconSize={SIZES.iconSmall}
                iconColor={theme.colors.text}
            />
            <TextInput
                returnKeyType="search"
                value={searchQuery}
                placeholder={placeholder}
                style={[styles.input, { color: theme.colors.text }]}
                placeholderTextColor={theme.colors.textSecondary}
                onChangeText={handleSearch}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        height: 48,
        marginHorizontal: SPACING.lg,
        marginBottom: SPACING.lg,
        paddingHorizontal: SPACING.lg,
        borderRadius: BORDERS.radius.xxl,
        borderWidth: BORDERS.width.thin,
    },
    input: {
        flex: 1,
        marginLeft: SPACING.md,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
});
