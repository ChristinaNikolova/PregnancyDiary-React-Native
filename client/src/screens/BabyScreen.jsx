import { StyleSheet, View } from "react-native";
import BabyOnTheWay from "../components/baby/BabyOnTheWay";
import BabyProfile from "../components/baby/BabyProfile";
import useDiaryContext from "../contexts/diary/useDiaryContext";
import useThemeContext from "../contexts/theme/useThemeContext";

export default function BabyScreen() {
    const { theme } = useThemeContext();
    const { diary } = useDiaryContext();

    return (
        <View
            style={[styles.container, { backgroundColor: theme.colors.background }]}
        >
            {diary?.isBabyBorn ? (
                <BabyProfile babyId={diary?.babyId} />
            ) : (
                <BabyOnTheWay />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
