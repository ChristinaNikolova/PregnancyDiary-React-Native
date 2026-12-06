import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import {
    GestureDetector,
    useExclusiveGestures,
    useNativeGesture,
} from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomAlert from "../components/shared/CustomAlert";
import Icon from "../components/shared/Icon";
import ListActivityIndicator from "../components/shared/ListActivityIndicator";
import NavigationHeader from "../components/shared/NavigationHeader";
import PressableIcon from "../components/shared/PressableIcon";
import SwipeHint from "../components/shared/SwipeHint";
import Tag from "../components/shared/Tag";
import BabySingleMeasurement from "../components/week/BabySingleMeasurement";
import SwipeableMeasurements from "../components/week/SwipeableMeasurements";
import useThemeContext from "../contexts/theme/useThemeContext";
import useAlert from "../hooks/useAlert";
import useClipboard from "../hooks/useClipboard";
import useDelayedLoading from "../hooks/useDelayedLoading";
import useFetch from "../hooks/useFetch";
import useSwipeNavigation from "../hooks/useSwipeNavigation";
import { ROUTES } from "../navigation/routes";
import { BORDERS, SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods } from "../utils/constants/global";
import { getWeekImage } from "../utils/helpers/image";
import { getAvailableWeeks } from "../utils/helpers/pregnancy";
import { triggerHaptic } from "../utils/native-helpers/haptics";

export default function WeekDetailsScreen({ route, navigation }) {
    const { id, title, dueDate, weeks } = route.params;
    const { theme } = useThemeContext();
    const { copyToClipboard, isCopied } = useClipboard();

    const isFirstFocus = useRef(true);
    const currentWeekId = useRef(id);

    const [weekTitle, setWeekTitle] = useState(title ?? null);
    const [isChangingWeek, setIsChangingWeek] = useState(false);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.WEEKS}`;
    const {
        values: fetchedWeek,
        loading,
        execute,
    } = useFetch(weeks ? null : `${url}/${id}`);

    const showLoader = useDelayedLoading({ loading });

    const {
        weekTitles,
        selectedWeekTitle,
        week: selectedWeek,
    } = getAvailableWeeks(weeks, dueDate, weekTitle, fetchedWeek);

    const week =
        fetchedWeek?.title === selectedWeekTitle ? fetchedWeek : selectedWeek;

    currentWeekId.current = week?.id ?? id;

    useEffect(() => {
        if (!loading) {
            setIsChangingWeek(false);
        }
    }, [loading, selectedWeekTitle]);

    useFocusEffect(
        useCallback(() => {
            if (isFirstFocus.current) {
                isFirstFocus.current = false;
                return;
            }

            execute(`${url}/${currentWeekId.current}`, httpMethods.GET).catch(
                (error) => {
                    showAlert({
                        message: error.message,
                    });
                },
            );
        }, [execute]),
    );

    const handleWeekChange = (targetTitle) => {
        if (isChangingWeek || !targetTitle) return;

        setIsChangingWeek(true);
        setWeekTitle(targetTitle);
    };

    const swipeGesture = useSwipeNavigation({
        ids: weekTitles,
        currentId: selectedWeekTitle,
        isChanging: isChangingWeek,
        onChange: handleWeekChange,
    });

    const nativeGesture = useNativeGesture({});
    const composedGesture = useExclusiveGestures(swipeGesture, nativeGesture);

    const handleCopy = () => {
        copyToClipboard(week.text);
    };

    const handleEdit = () => {
        triggerHaptic();
        navigation.navigate(ROUTES.WEEK_UPDATE, { id: currentWeekId.current });
    };

    const image = getWeekImage(week?.title);

    return (
        <>
            <SafeAreaView
                style={[styles.container, { backgroundColor: theme.colors.background }]}
                edges={["top", "left", "right"]}
            >
                <View style={styles.navigationHeader}>
                    <NavigationHeader />
                </View>
                <GestureDetector gesture={composedGesture}>
                    <ScrollView
                        style={[
                            styles.container,
                            { backgroundColor: theme.colors.background },
                        ]}
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.hero}>
                            <Image source={image} style={styles.image} />
                            <View style={styles.weekInfo}>
                                <Text style={[styles.weekTitle, { color: theme.colors.text }]}>
                                    Week {week?.title}
                                </Text>
                                <Tag text={`${week?.trimester} trimester`} />
                                <Text style={[styles.babySize, { color: theme.colors.text }]}>
                                    Your baby is the size of {week?.babySize}
                                </Text>
                                <View style={styles.measurements}>
                                    <BabySingleMeasurement
                                        iconName="resize-outline"
                                        measurement={week?.babyAverageHeight}
                                        unit="cm"
                                    />
                                    <BabySingleMeasurement
                                        iconName="scale-outline"
                                        measurement={week?.babyAverageWeight}
                                        unit="g"
                                    />
                                </View>
                            </View>
                        </View>
                        {weeks && (
                            <SwipeHint
                                text="← Swipe to follow your baby's journey →"
                                current={selectedWeekTitle}
                                length={weekTitles.length}
                            />
                        )}
                        <View style={styles.development}>
                            <View style={styles.sectionTitleWrapper}>
                                <Text
                                    style={[styles.sectionTitle, { color: theme.colors.text }]}
                                >
                                    Baby development
                                </Text>
                                <PressableIcon
                                    iconName={isCopied ? "checkmark" : "copy-outline"}
                                    handlePress={handleCopy}
                                />
                            </View>
                            <Text
                                style={[
                                    styles.description,
                                    { color: theme.colors.textSecondary },
                                ]}
                            >
                                {week?.text}
                            </Text>
                        </View>
                        <View
                            style={[
                                styles.section,
                                {
                                    backgroundColor: theme.colors.surface,
                                    borderColor: theme.colors.border,
                                },
                            ]}
                        >
                            <View style={styles.sectionHeader}>
                                <View
                                    style={[
                                        styles.iconContainer,
                                        { backgroundColor: theme.colors.secondary },
                                    ]}
                                >
                                    <Icon name="heart-outline" color={theme.colors.primary} />
                                </View>
                                <View style={styles.headerText}>
                                    <Text
                                        style={[styles.cardTitle, { color: theme.colors.text }]}
                                    >
                                        My measurements
                                    </Text>
                                    <Text
                                        style={[
                                            styles.cardSubtitle,
                                            { color: theme.colors.textSecondary },
                                        ]}
                                    >
                                        Your measurements for this week
                                    </Text>
                                </View>
                            </View>
                            <SwipeableMeasurements
                                weight={week?.myWeight}
                                bellySize={week?.myBellySize}
                                handlePress={handleEdit}
                            />
                            <Text
                                style={[
                                    styles.footerText,
                                    { color: theme.colors.textSecondary },
                                ]}
                            >
                                Every little change matters
                            </Text>
                        </View>
                    </ScrollView>
                </GestureDetector>
                <CustomAlert {...alert} onClose={hideAlert} />
            </SafeAreaView>
            {showLoader && <ListActivityIndicator overlay />}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: SPACING.xxxl,
    },
    navigationHeader: {
        paddingHorizontal: SPACING.md,
    },
    content: {
        flexGrow: 1,
        padding: SPACING.md,
        paddingBottom: SPACING.xxl,
    },
    hero: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.lg,
        marginBottom: SPACING.xl,
    },
    image: {
        width: "40%",
        aspectRatio: 1,
        borderRadius: BORDERS.radius.xl,
    },
    weekInfo: {
        flex: 1,
        alignItems: "flex-start",
        justifyContent: "center",
        gap: SPACING.sm,
    },
    weekTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xxl,
    },
    trimester: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.xs,
        overflow: "hidden",
        borderRadius: BORDERS.radius.lg,
    },
    babySize: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    measurements: {
        gap: SPACING.md,
        marginTop: SPACING.sm,
    },
    development: {
        gap: SPACING.md,
        marginVertical: SPACING.xl,
    },
    sectionTitleWrapper: {
        flexDirection: "row",
        gap: SPACING.md,
    },
    sectionTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.md,
    },
    section: {
        marginBottom: SPACING.md,
        padding: SPACING.lg,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        marginBottom: SPACING.lg,
    },
    iconContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: 44,
        height: 44,
        borderRadius: BORDERS.radius.lg,
    },
    headerText: {
        flex: 1,
    },
    cardTitle: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.lg,
    },
    cardSubtitle: {
        marginTop: SPACING.xs,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    footerText: {
        marginTop: SPACING.lg,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
        textAlign: "center",
    },
});
