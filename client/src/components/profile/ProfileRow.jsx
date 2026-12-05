import { Pressable, StyleSheet } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useLeftSwipeable from "../../hooks/useLeftSwipeable";
import { BORDERS, SIZES } from "../../theme";
import Icon from "../shared/Icon";
import SwitchContainer from "../SwitchContainer";
import ProfileRowContent from "./ProfileRowContent";
import SwipeableLogoutAction from "./SwipeableLogoutAction";

export default function ProfileRow({
    id,
    title,
    iconName,
    iconSize,
    iconColor,
    isSwitch = false,
    switchValue = false,
    handlePress,
}) {
    const { theme } = useThemeContext();
    const swipeOptions = useLeftSwipeable();

    if (id === "logout") {
        return (
            <ReanimatedSwipeable
                renderLeftActions={(progress) => (
                    <SwipeableLogoutAction
                        progress={progress}
                        handlePress={handlePress}
                    />
                )}
                {...swipeOptions}
            >
                <ProfileRowContent
                    title="Swipe to logout"
                    iconName="log-out-outline"
                    iconSize={iconSize}
                    iconColor={iconColor}
                    textColor={theme.colors.error}
                />
            </ReanimatedSwipeable>
        );
    }

    return (
        <Pressable
            style={[styles.item, { borderBottomColor: theme.colors.border }]}
            onPress={isSwitch ? undefined : handlePress}
        >
            <ProfileRowContent
                title={title}
                iconName={iconName}
                iconSize={iconSize}
                iconColor={iconColor}
            />

            {isSwitch ? (
                <SwitchContainer switchValue={switchValue} onPress={handlePress} />
            ) : (
                <Icon
                    name="chevron-forward"
                    size={SIZES.iconSmall}
                    color={theme.colors.textSecondary}
                />
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    item: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 58,
        borderBottomWidth: BORDERS.width.thin,
    },
});
