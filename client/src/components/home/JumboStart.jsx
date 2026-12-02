import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { ROUTES } from "../../navigation/routes";
import { SPACING, TYPOGRAPHY } from "../../theme";
import { formMode } from "../../utils/constants/global";
import JumboWrapper from "./JumboWrapper";

export default function JumboStart() {
    const navigation = useNavigation();
    const { theme } = useThemeContext();

    const handlePress = () => {
        navigation.navigate(ROUTES.DIARY_FORM, { mode: formMode.CREATE });
    };

    return (
        <JumboWrapper
            title=" You don't have a diary yet?"
            buttonText="Create Diary"
            handlePress={handlePress}
        >
            <Text style={[styles.description, { color: theme.colors.text }]}>
                Create your pregnancy diary and keep all your precious moments in one
                place.
            </Text>
        </JumboWrapper>
    );
}

const styles = StyleSheet.create({
    description: {
        marginBottom: SPACING.xl,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.md,
        textAlign: "center",
    },
});
