import { Modal, Pressable, StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";

export default function ModalWrapper({
    isVisible,
    animationType,
    overlayStyle,
    handleClose,
    children,
}) {
    const { theme } = useThemeContext();

    return (
        <Modal
            visible={isVisible}
            transparent
            animationType={animationType}
            onRequestClose={handleClose}
        >
            <View
                style={[
                    styles.overlay,
                    overlayStyle,
                    { backgroundColor: theme.colors.greyBackground },
                ]}
            >
                <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
                <View style={styles.content}>{children}</View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
    },
    content: {
        zIndex: 1,
    },
});
