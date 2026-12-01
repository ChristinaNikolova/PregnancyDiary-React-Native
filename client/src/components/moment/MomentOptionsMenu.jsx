import { StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING } from "../../theme";
import ModalWrapper from "../shared/ModalWrapper";
import MenuOption from "./MenuOption";

export default function MomentOptionsMenu({
    isVisible,
    isCopied,
    handleClose,
    handleCopy,
    handleEdit,
    handleDelete,
    handleShare,
}) {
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
                <MenuOption
                    iconName="create-outline"
                    label="Edit"
                    handlePress={handleEdit}
                />
                <MenuOption
                    iconName="copy-outline"
                    label={isCopied ? "Copied!" : "Copy text"}
                    isCopied={isCopied}
                    handlePress={handleCopy}
                />
                <MenuOption
                    iconName="share-outline"
                    label="Share"
                    handlePress={handleShare}
                />
                <MenuOption
                    iconName="trash-outline"
                    label="Delete"
                    showDivider={false}
                    handlePress={handleDelete}
                />
            </View>
        </ModalWrapper>
    );
}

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
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
    },
});
