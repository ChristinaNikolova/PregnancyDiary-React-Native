import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useFetch from "../../hooks/useFetch";
import { ROUTES } from "../../navigation/routes";
import { SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import { apiPaths } from "../../utils/constants/api";
import { getGenderLabel } from "../../utils/helpers/gender";
import { getCurrentWeek } from "../../utils/helpers/pregnancy";
import Icon from "../shared/Icon";
import JumboWrapper from "./JumboWrapper";

export default function JumboDiary({ id, title, dueDate, gender }) {
    const navigation = useNavigation();
    const { theme } = useThemeContext();

    const currentWeek = getCurrentWeek(dueDate);
    const { values: currentWeekId, loading } = useFetch(
        `${apiPaths.DIARIES}/${id}/${currentWeek}`,
    );

    const handlePress = () => {
        if (loading || !currentWeekId) return;

        navigation.navigate(ROUTES.WEEKS_NAVIGATOR, {
            screen: ROUTES.WEEK_DETAILS,
            params: {
                id: currentWeekId,
            },
        });
    };

    return (
        <JumboWrapper
            title={title}
            buttonText="My Pregnancy"
            handlePress={handlePress}
        >
            <View
                style={[styles.divider, { backgroundColor: theme.colors.border }]}
            />
            <View style={styles.infoContainer}>
                <View style={styles.infoRow}>
                    <Icon
                        name="calendar-outline"
                        size={SIZES.iconLarge}
                        color={theme.colors.primary}
                    />
                    <View style={styles.infoTextContainer}>
                        <Text
                            style={[styles.infoLabel, { color: theme.colors.textSecondary }]}
                        >
                            Due date:
                        </Text>
                        <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                            {dueDate}
                        </Text>
                    </View>
                </View>
                <View style={styles.infoRow}>
                    <Icon
                        name="transgender-outline"
                        size={SIZES.iconLarge}
                        color={theme.colors.primary}
                    />
                    <View style={styles.infoTextContainer}>
                        <Text
                            style={[styles.infoLabel, { color: theme.colors.textSecondary }]}
                        >
                            Baby's gender:
                        </Text>
                        <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                            {getGenderLabel(gender)}
                        </Text>
                    </View>
                </View>
            </View>
        </JumboWrapper>
    );
}

const styles = StyleSheet.create({
    divider: {
        height: 1,
        marginBottom: SPACING.sm,
    },
    infoContainer: {
        gap: SPACING.md,
        marginBottom: SPACING.lg,
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
    },
    infoTextContainer: {
        flex: 1,
        gap: SPACING.xs,
    },
    infoLabel: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    infoValue: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
});
