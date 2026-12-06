import { useEffect, useState } from "react";
import {
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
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
import useThemeContext from "../contexts/theme/useThemeContext";
import useAlert from "../hooks/useAlert";
import useClipboard from "../hooks/useClipboard";
import useDelayedLoading from "../hooks/useDelayedLoading";
import useFetch from "../hooks/useFetch";
import useSwipeNavigation from "../hooks/useSwipeNavigation";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods } from "../utils/constants/global";

export default function MomentDetailsScreen({ route }) {
    const momentIds = route.params.momentIds || [];
    const { theme } = useThemeContext();
    const { copyToClipboard, isCopied } = useClipboard();

    const [momentId, setMomentId] = useState(route.params.id);
    const [isChangingMoment, setIsChangingMoment] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.MOMENTS}/${momentId}`;
    const { values: moment, execute, loading } = useFetch(url);

    useEffect(() => {
        if (!loading) {
            setIsChangingMoment(false);
        }
    }, [loading]);

    const showLoader = useDelayedLoading({ loading });

    const handleMomentChange = (targetId) => {
        if (isChangingMoment || !targetId) return;

        setIsChangingMoment(true);
        setMomentId(targetId);
    };

    const swipeGesture = useSwipeNavigation({
        ids: momentIds,
        currentId: momentId,
        isChanging: isChangingMoment,
        onChange: handleMomentChange,
    });

    const nativeGesture = useNativeGesture({});
    const composedGesture = useExclusiveGestures(swipeGesture, nativeGesture);

    const handleCopy = () => {
        copyToClipboard(moment.content);
    };

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await execute(url, httpMethods.GET);
        } catch (error) {
            showAlert({
                message: error.message,
            });
        } finally {
            setRefreshing(false);
        }
    };

    const currentIndex = momentIds.indexOf(momentId);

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
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={handleRefresh}
                                colors={[theme.colors.primary]}
                                tintColor={theme.colors.primary}
                            />
                        }
                    >
                        <View style={styles.header}>
                            <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
                                My Moment
                            </Text>
                            <View style={styles.headerActions}>
                                <PressableIcon
                                    iconName={isCopied ? "checkmark-outline" : "copy-outline"}
                                    handlePress={handleCopy}
                                />
                            </View>
                        </View>
                        <View style={styles.pictureContainer}>
                            <Image
                                source={
                                    moment?.picture?.url
                                        ? { uri: moment.picture.url }
                                        : require("../assets/images/welcome.png")
                                }
                                style={styles.picture}
                                resizeMode="cover"
                            />
                        </View>
                        {momentIds.length ? (
                            <SwipeHint
                                text="← Swipe to explore more moments →"
                                current={currentIndex + 1}
                                length={momentIds.length}
                            />
                        ) : null}
                        <View style={styles.dateContainer}>
                            <Icon
                                name="calendar-outline"
                                size={SIZES.iconSmall}
                                color={theme.colors.primary}
                            />
                            <Text
                                style={[styles.date, { color: theme.colors.textSecondary }]}
                            >
                                {moment?.date}
                            </Text>
                        </View>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            Our special moment
                        </Text>
                        <View
                            style={[styles.divider, { backgroundColor: theme.colors.border }]}
                        />
                        <View style={styles.descriptionContainer}>
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                {moment?.title}
                            </Text>
                            <Text
                                style={[
                                    styles.description,
                                    { color: theme.colors.textSecondary },
                                ]}
                            >
                                {moment?.content}
                            </Text>
                        </View>
                    </ScrollView>
                </GestureDetector>
            </SafeAreaView>
            {showLoader && <ListActivityIndicator overlay />}
            <CustomAlert {...alert} onClose={hideAlert} />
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
    headerActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.xl,
        marginRight: SPACING.lg,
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
