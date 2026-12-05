import { useNavigation } from "@react-navigation/native";
import { useRef } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useRightSwipeable from "../../hooks/useRightSwipeable";
import { ROUTES } from "../../navigation/routes";
import { BORDERS, EFFECTS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import { triggerHaptic } from "../../utils/native-helpers/haptics";
import Icon from "../shared/Icon";
import SwipeableAction from "../shared/SwipeableAction";

export default function MomentCard({
    id,
    title,
    content,
    picture,
    date,
    momentIds,
    handleEdit,
    handleDelete,
}) {
    const { theme } = useThemeContext();
    const swipeProps = useRightSwipeable();

    const swipeableRef = useRef(null);
    const navigation = useNavigation();

    const handleEditPress = () => {
        swipeableRef.current?.close();
        handleEdit(id);
    };

    const handleDeletePress = () => {
        swipeableRef.current?.close();
        handleDelete(id);
    };

    const handlePress = () => {
        triggerHaptic();
        navigation.navigate(ROUTES.MOMENT_DETAILS, {
            id,
            momentIds,
        });
    };

    const renderRightActions = (progress) => (
        <>
            <SwipeableAction
                iconName="pencil"
                progress={progress}
                handlePress={handleEditPress}
            />
            <SwipeableAction
                iconName="trash-outline"
                progress={progress}
                handlePress={handleDeletePress}
            />
        </>
    );

    return (
        <ReanimatedSwipeable
            ref={swipeableRef}
            renderRightActions={renderRightActions}
            {...swipeProps}
        >
            <Pressable
                style={({ pressed }) => [
                    styles.container,
                    { borderBottomColor: theme.colors.border },
                    pressed && { opacity: EFFECTS.opacity },
                ]}
                onPress={handlePress}
            >
                <View style={styles.imageContainer}>
                    <Image
                        source={
                            picture?.url
                                ? { uri: picture.url }
                                : require("../../assets/images/welcome.png")
                        }
                        style={styles.image}
                        resizeMode="cover"
                    />
                </View>
                <View style={styles.content}>
                    <View style={styles.dateContainer}>
                        <Icon
                            name="calendar-outline"
                            size={SIZES.iconMedium}
                            color={theme.colors.primary}
                        />
                        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
                            {date}
                        </Text>
                    </View>
                    <Text
                        style={[styles.title, { color: theme.colors.text }]}
                        numberOfLines={1}
                    >
                        {title}
                    </Text>
                    <Text
                        style={[styles.description, { color: theme.colors.textSecondary }]}
                        numberOfLines={2}
                    >
                        {content}
                    </Text>
                </View>
                <Icon name="chevron-forward-outline" color={theme.colors.secondary} />
            </Pressable>
        </ReanimatedSwipeable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        padding: SPACING.sm,
        minHeight: 120,
        borderBottomWidth: BORDERS.width.thin,
    },
    imageContainer: {
        width: 104,
        height: 104,
        borderRadius: BORDERS.radius.lg,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    content: {
        flex: 1,
        gap: SPACING.xs,
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.xs,
    },
    date: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.xs,
    },
    title: {
        fontFamily: TYPOGRAPHY.fontFamily.semiBold,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    description: {
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
        lineHeight: TYPOGRAPHY.lineHeight.sm,
    },
});
