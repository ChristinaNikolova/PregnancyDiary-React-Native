import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import useThemeContext from "../../contexts/theme/useThemeContext";
import useRightSwipeable from "../../hooks/useRightSwipeable";
import { BORDERS, SPACING } from "../../theme";
import SwipeableAction from "../shared/SwipeableAction";
import SingleMeasurement from "./SingleMeasurement";

export default function SwipeableMeasurements({
    weight,
    bellySize,
    handlePress,
}) {
    const { theme } = useThemeContext();
    const swipeProps = useRightSwipeable();

    const swipeableRef = useRef(null);

    const handleEditPress = () => {
        swipeableRef.current?.close();
        handlePress();
    };

    const renderRightActions = (progress) => (
        <SwipeableAction
            iconName="pencil"
            progress={progress}
            handlePress={handleEditPress}
        />
    );

    return (
        <ReanimatedSwipeable
            ref={swipeableRef}
            renderRightActions={renderRightActions}
            {...swipeProps}
        >
            <View
                style={[
                    styles.section,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border,
                    },
                ]}
            >
                <View style={styles.row}>
                    <SingleMeasurement
                        iconName="scale-outline"
                        label="My weight"
                        measurement={weight}
                        unit="kg"
                    />
                    <SingleMeasurement
                        iconName="resize-outline"
                        label="Belly size"
                        measurement={bellySize}
                        unit="cm"
                    />
                </View>
            </View>
        </ReanimatedSwipeable>
    );
}

const styles = StyleSheet.create({
    section: {
        padding: SPACING.lg,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xl,
    },
    row: {
        flexDirection: "row",
        gap: SPACING.md,
    },
});
