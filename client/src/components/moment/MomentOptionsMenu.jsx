import { Pressable, StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING, TYPOGRAPHY } from "../../theme";
import Icon from "../shared/Icon";
import ModalWrapper from "../shared/ModalWrapper";

export default function MomentOptionsMenu({ isVisible, handleClose }) {
    const { theme } = useThemeContext();

    return (
        <ModalWrapper
            isVisible={isVisible}
            animationType="fade"
            handleClose={handleClose}
        >
            <View
                style={[
                    styles.menu,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border,
                    },
                ]}
            >
                <Pressable style={styles.menuItem}>
                    <Icon name="create-outline" color={theme.colors.text} />
                    <Text style={[styles.menuText, { color: theme.colors.text }]}>
                        Edit moment
                    </Text>
                </Pressable>

                <View
                    style={[styles.divider, { backgroundColor: theme.colors.border }]}
                />

                <Pressable style={styles.menuItem}>
                    <Icon name="copy-outline" color={theme.colors.text} />
                    <Text style={[styles.menuText, { color: theme.colors.text }]}>
                        Copy text
                    </Text>
                </Pressable>

                <View
                    style={[styles.divider, { backgroundColor: theme.colors.border }]}
                />

                <Pressable style={styles.menuItem}>
                    <Icon name="share-outline" color={theme.colors.text} />
                    <Text style={[styles.menuText, { color: theme.colors.text }]}>
                        Share
                    </Text>
                </Pressable>

                <View
                    style={[styles.divider, { backgroundColor: theme.colors.border }]}
                />

                <Pressable style={styles.menuItem}>
                    <Icon name="trash-outline" color={theme.colors.error} />
                    <Text style={[styles.menuText, { color: theme.colors.error }]}>
                        Delete moment
                    </Text>
                </Pressable>
            </View>
        </ModalWrapper>
    );
}
// todo check styles
const styles = StyleSheet.create({
    menu: {
        position: "absolute",
        top: 100,
        right: SPACING.lg,
        width: 210,
        paddingVertical: SPACING.xs,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.lg,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
    },
    menuText: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    divider: {
        height: BORDERS.width.thin,
        marginHorizontal: SPACING.lg,
    },
});
