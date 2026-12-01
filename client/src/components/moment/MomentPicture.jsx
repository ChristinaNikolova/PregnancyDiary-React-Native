import { Image, StyleSheet, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SPACING } from "../../theme";
import EditRoundButton from "../profile/EditRoundButton";

export default function FormPicture({
    image,
    iconName,
    iconColor,
    handlePress,
}) {
    const { theme } = useThemeContext();

    return (
        <View style={styles.container}>
            <Image
                source={image}
                style={[styles.picture, { backgroundColor: theme.colors.border }]}
                resizeMode="cover"
            />
            <EditRoundButton
                iconName={iconName}
                iconColor={iconColor}
                handlePress={handlePress}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: SPACING.sm,
        position: "relative",
    },
    picture: {
        width: "100%",
        height: 180,
        borderRadius: BORDERS.radius.lg,
    },
});
