import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileRow from "../components/profile/ProfileRow";
import useAuthContext from "../contexts/auth/useAuthContext";
import useDiaryContext from "../contexts/diary/useDiaryContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import useNotificationSettings from "../hooks/useNotificationSettings";
import { ROUTES } from "../navigation/routes";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../theme";

export default function ProfileScreen({ navigation }) {
    const { user, logout } = useAuthContext();
    const { isDarkMode, toggleTheme, theme } = useThemeContext();
    const { hasDiary } = useDiaryContext();

    const { notificationsEnabled, updateNotificationsEnabled } =
        useNotificationSettings();

    const handleFavouritesPress = () => {
        navigation.navigate(ROUTES.BLOG_TAB, {
            screen: ROUTES.BLOG,
            params: {
                showFavourites: true,
            },
        });
    };

    const handleMyProfilePress = () => {
        navigation.navigate(ROUTES.UPDATE_PROFILE);
    };

    const menuItems = [
        {
            id: "profile",
            title: "My profile",
            iconName: "person-outline",
            iconSize: SIZES.iconMedium,
            iconColor: theme.colors.textSecondary,
            onPress: handleMyProfilePress,
        },
        {
            id: "favorites",
            title: "Favourite articles",
            iconName: "heart-outline",
            iconSize: SIZES.iconMedium,
            iconColor: theme.colors.textSecondary,
            onPress: handleFavouritesPress,
        },
        {
            id: "theme",
            title: "Dark theme",
            iconName: "moon-outline",
            iconSize: SIZES.iconMedium,
            iconColor: theme.colors.textSecondary,
            isSwitch: true,
            switchValue: isDarkMode,
            onPress: toggleTheme,
        },
        {
            id: "notifications",
            title: "Weekly pregnancy updates",
            iconName: "notifications-outline",
            iconSize: SIZES.iconMedium,
            iconColor: theme.colors.textSecondary,
            isSwitch: true,
            switchValue: notificationsEnabled,
            onPress: updateNotificationsEnabled,
        },
        {
            id: "logout",
            title: "Logout",
            iconName: "log-out-outline",
            iconSize: SIZES.iconMedium,
            iconColor: theme.colors.error,
            onPress: logout,
        },
    ];

    const visibleMenuItems = menuItems.filter(
        (item) => item.id !== "notifications" || hasDiary,
    );

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            edges={["top", "left", "right"]}
        >
            <View
                style={[
                    styles.userContainer,
                    { borderBottomColor: theme.colors.border },
                ]}
            >
                <Image
                    source={
                        user.picture?.url
                            ? { uri: user.picture.url }
                            : require("../assets/images/default_profile_image.png")
                    }
                    style={styles.avatar}
                />
                <View style={styles.userInfo}>
                    <Text style={[styles.userName, { color: theme.colors.text }]}>
                        {user.firstName} {user.lastName}
                    </Text>
                    <Text style={[styles.email, { color: theme.colors.textSecondary }]}>
                        {user.email}
                    </Text>
                </View>
            </View>
            <View style={[styles.menu, { backgroundColor: theme.colors.surface }]}>
                {visibleMenuItems.map((item) => (
                    <ProfileRow
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        iconName={item.iconName}
                        iconSize={item.iconSize}
                        iconColor={item.iconColor}
                        isSwitch={item.isSwitch}
                        switchValue={item.switchValue}
                        handlePress={item.onPress}
                    />
                ))}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.xl,
    },
    userContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        paddingBottom: SPACING.lg,
        borderBottomWidth: BORDERS.width.thin,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: BORDERS.radius.round,
    },
    userInfo: {
        flex: 1,
        gap: SPACING.xs,
    },
    userName: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    email: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    menu: {
        marginTop: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDERS.radius.xl,
    },
});
