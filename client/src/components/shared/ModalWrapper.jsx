import { Modal, Pressable, StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";

export default function ModalWrapper({
    isVisible,
    animationType = "fade",
    overlayStyle,
    handleClose,
    children,
}) {
    const { theme } = useThemeContext();

    return (
        <Modal
            visible={isVisible}
            transparent
            statusBarTranslucent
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
                <View style={styles.content} pointerEvents="box-none">
                    {children}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
    },
    content: {
        ...StyleSheet.absoluteFillObject,
    },
});
