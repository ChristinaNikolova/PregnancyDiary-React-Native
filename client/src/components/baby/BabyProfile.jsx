import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useRef, useState } from "react";
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useAlert from "../../hooks/useAlert";
import useFetch from "../../hooks/useFetch";
import { ROUTES } from "../../navigation/routes";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import { apiPaths } from "../../utils/constants/api";
import { formMode, httpMethods } from "../../utils/constants/global";
import BabyProfileRow from "../profile/BabyProfileRow";
import ProfilePicture from "../profile/ProfilePicture";
import CustomAlert from "../shared/CustomAlert";
import ListActivityIndicator from "../shared/ListActivityIndicator";
import NavigationHeader from "../shared/NavigationHeader";

export default function BabyProfile({ babyId }) {
    const { theme } = useThemeContext();

    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation();
    const isFirstFocus = useRef(true);

    const { alert, showAlert, hideAlert } = useAlert();

    const url = `${apiPaths.BABIES}/${babyId}`;
    const { values: baby, execute, loading } = useFetch(url);

    useFocusEffect(
        useCallback(() => {
            if (isFirstFocus.current) {
                isFirstFocus.current = false;
                return;
            }

            execute(url, httpMethods.GET).catch((error) => {
                showAlert({
                    message: error.message,
                });
            });
        }, [execute, url]),
    );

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

    const babyImage = baby?.picture?.url
        ? { uri: baby.picture.url }
        : require("../../assets/images/welcome.png");

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <NavigationHeader />
            <ScrollView
                style={styles.container}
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
                {loading && !refreshing ? (
                    <ListActivityIndicator />
                ) : (
                    <>
                        <View style={styles.profile}>
                            <ProfilePicture
                                image={babyImage}
                                iconName="pencil"
                                iconColor={theme.colors.white}
                                iconSize={SIZES.iconSmall}
                                handlePress={() =>
                                    navigation.navigate(ROUTES.BABY_FORM, {
                                        mode: formMode.UPDATE,
                                        baby,
                                    })
                                }
                            />
                            <Text style={[styles.name, { color: theme.colors.text }]}>
                                {baby?.name}
                            </Text>
                        </View>
                        <View
                            style={[
                                styles.details,
                                {
                                    borderColor: theme.colors.border,
                                    backgroundColor: theme.colors.surface,
                                },
                            ]}
                        >
                            <BabyProfileRow
                                iconName="calendar-outline"
                                label="Date of birth"
                                value={baby?.birthDate}
                            />
                            <View
                                style={[
                                    styles.separator,
                                    { backgroundColor: theme.colors.border },
                                ]}
                            />
                            <BabyProfileRow
                                iconName="time-outline"
                                label="Time of birth"
                                value={baby?.birthTime}
                            />
                            <View
                                style={[
                                    styles.separator,
                                    { backgroundColor: theme.colors.border },
                                ]}
                            />
                            <BabyProfileRow
                                iconName="transgender-outline"
                                label="Gender"
                                value={baby?.gender}
                            />
                            <View
                                style={[
                                    styles.separator,
                                    { backgroundColor: theme.colors.border },
                                ]}
                            />
                            <BabyProfileRow
                                iconName="resize-outline"
                                label="Height"
                                value={`${baby?.height} cm`}
                            />
                            <View
                                style={[
                                    styles.separator,
                                    { backgroundColor: theme.colors.border },
                                ]}
                            />
                            <BabyProfileRow
                                iconName="scale-outline"
                                label="Weight"
                                value={`${baby?.weight} kg`}
                            />
                        </View>
                    </>
                )}
            </ScrollView>
            <CustomAlert {...alert} onClose={hideAlert} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACING.md,
    },
    profile: {
        alignItems: "center",
        marginVertical: SPACING.lg,
    },
    name: {
        fontFamily: TYPOGRAPHY.fontFamily.bold,
        fontSize: TYPOGRAPHY.fontSize.xl,
    },
    details: {
        paddingHorizontal: SPACING.md,
        borderRadius: BORDERS.radius.xl,
        borderWidth: BORDERS.width.thin,
    },
    separator: {
        height: BORDERS.width.thin,
    },
});
