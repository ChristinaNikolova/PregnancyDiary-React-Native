import { useRef, useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from "react-native";
import useThemeContext from "../../contexts/theme/useThemeContext";
import { BORDERS, SIZES, SPACING, TYPOGRAPHY } from "../../theme";
import ClientError from "../shared/ClientError";
import Icon from "../shared/Icon";
import ModalWrapper from "../shared/ModalWrapper";
import FormInputOption from "./FormInputOption";

const OPTION_HEIGHT = SPACING.lg * 2 + TYPOGRAPHY.fontSize.md * 1.4;
const MAX_DROPDOWN_HEIGHT = 240;

export default function FormSelectInput({
    fieldName,
    placeholder,
    iconName,
    fieldHandler,
    error,
    options,
}) {
    const inputRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [dropdownPosition, setDropdownPosition] = useState({
        top: 0,
        maxHeight: MAX_DROPDOWN_HEIGHT,
    });

    const { height: windowHeight } = useWindowDimensions();
    const { theme } = useThemeContext();

    const { value, onChange, onBlur } = fieldHandler(fieldName);
    const selectedOption = options.find((option) => option.value === value);

    const handleOpen = () => {
        inputRef.current?.measureInWindow((x, y, width, height) => {
            const dropdownHeight = Math.min(
                options.length * OPTION_HEIGHT + SPACING.md * 2,
                MAX_DROPDOWN_HEIGHT,
            );

            const spaceBelow = windowHeight - (y + height);
            const spaceAbove = y;

            const openUp = spaceBelow < dropdownHeight && spaceAbove > spaceBelow;

            setDropdownPosition({
                top: openUp
                    ? Math.max(y - dropdownHeight - SPACING.sm, SPACING.md)
                    : y + height + SPACING.sm,
                maxHeight: openUp
                    ? Math.min(dropdownHeight, spaceAbove - SPACING.md)
                    : Math.min(dropdownHeight, spaceBelow - SPACING.md),
            });

            setIsVisible(true);
        });
    };

    const handleSelect = (selectedValue) => {
        onChange(selectedValue);
        onBlur();
        setIsVisible(false);
    };

    const handleClose = () => {
        onBlur();
        setIsVisible(false);
    };

    return (
        <>
            <Pressable
                ref={inputRef}
                style={[styles.inputContainer, { borderColor: theme.colors.border }]}
                onPress={handleOpen}
            >
                <Icon
                    name={iconName}
                    size={SIZES.iconSmall}
                    color={theme.colors.textSecondary}
                />
                <Text
                    style={[
                        selectedOption ? styles.value : styles.placeholder,
                        {
                            color: selectedOption
                                ? theme.colors.text
                                : theme.colors.textSecondary,
                        },
                    ]}
                >
                    {selectedOption?.label || placeholder}
                </Text>
                <Icon
                    name="chevron-down-outline"
                    size={SIZES.iconSmall}
                    color={theme.colors.textSecondary}
                />
            </Pressable>
            <ModalWrapper
                isVisible={isVisible}
                animationType="fade"
                handleClose={handleClose}
            >
                <View
                    style={[
                        styles.dropdown,
                        {
                            top: dropdownPosition.top,
                            maxHeight: dropdownPosition.maxHeight,
                            backgroundColor: theme.colors.surface,
                            borderColor: theme.colors.border,
                        },
                    ]}
                >
                    {options.map((option) => (
                        <FormInputOption
                            key={option.value}
                            label={option.label}
                            value={option.value}
                            selectedValue={value}
                            handleSelect={handleSelect}
                        />
                    ))}
                </View>
            </ModalWrapper>
            {error ? <ClientError error={error} /> : null}
        </>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        padding: SPACING.lg,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius.xxl,
    },
    placeholder: {
        flex: 1,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    value: {
        flex: 1,
        fontFamily: TYPOGRAPHY.fontFamily.regular,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    dropdown: {
        position: "absolute",
        left: SPACING.xl,
        right: SPACING.xl,
        padding: SPACING.md,
        borderWidth: BORDERS.width.thin,
        borderRadius: BORDERS.radius,
        overflow: "scroll",
    },
});
