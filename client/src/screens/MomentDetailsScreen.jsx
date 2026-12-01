import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import Icon from "../components/shared/Icon";
import PressableIcon from "../components/shared/PressableIcon";
import useThemeContext from "../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";

export default function MomentDetailsScreen({ route }) {
    const { id, title, content, picture, date } = route.params;
    const { theme } = useThemeContext();

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
                    My Moment
                </Text>
                <PressableIcon iconName="ellipsis-vertical" />
            </View>
            <View style={styles.pictureContainer}>
                <Image
                    source={
                        picture?.url
                            ? { uri: picture.url }
                            : require("../assets/images/welcome.png")
                    }
                    style={styles.picture}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.dateContainer}>
                <Icon
                    name="calendar-outline"
                    size={SIZES.iconSmall}
                    color={theme.colors.primary}
                />
                <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
                    {date}
                </Text>
            </View>
            <Text style={[styles.title, { color: theme.colors.text }]}>
                Our special moment ♡
            </Text>
            <View
                style={[styles.divider, { backgroundColor: theme.colors.border }]}
            />
            <View style={styles.descriptionContainer}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                    {title}
                </Text>

                <Text
                    style={[styles.description, { color: theme.colors.textSecondary }]}
                >
                    {content}
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        gap: SPACING.lg,
        padding: SPACING.lg,
        paddingBottom: SPACING.xxxl,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    headerTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.lg,
    },
    pictureContainer: {
        width: "100%",
        height: 280,
        borderRadius: BORDERS.radius.xl,
        overflow: "hidden",
    },
    picture: {
        width: "100%",
        height: "100%",
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.sm,
        marginTop: SPACING.xs,
    },
    date: {
        fontFamily: TYPOGRAPHY.fontFamily.medium,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xxl,
        lineHeight: TYPOGRAPHY.lineHeight.xxl,
    },
    divider: {
        height: BORDERS.width.thin,
        width: "100%",
    },
    descriptionContainer: {
        gap: SPACING.md,
    },
    sectionTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.lg,
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.lg,
    },
});
