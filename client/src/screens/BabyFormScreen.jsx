import { useState } from "react";
import { StyleSheet, View } from "react-native";
import FormDatePickerInput from "../components/form/FormDatePickerInput";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import FormInput from "../components/form/FormInput";
import FormSelectInput from "../components/form/FormSelectInput";
import FormWrapper from "../components/form/FormWrapper";
import ProfilePicture from "../components/profile/ProfilePicture";
import PressableTag from "../components/shared/PressableTag";
import PressableText from "../components/shared/PressableText";
import PrimaryButton from "../components/shared/PrimaryButton";
import ServerError from "../components/shared/ServerError";
import useThemeContext from "../contexts/theme/useThemeContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import usePhotoPicker from "../hooks/usePhotoPicker";
import { ROUTES } from "../navigation/routes";
import { SPACING } from "../theme";
import { apiPaths } from "../utils/constants/api";
import {
    babyGenderOptions,
    formMode,
    httpMethods,
    primaryButtonText,
} from "../utils/constants/global";
import { formHelpers } from "../utils/helpers/form";
import { logError } from "../utils/helpers/logger";

export default function BabyFormScreen({ navigation, route }) {
    const { theme } = useThemeContext();

    const { mode, diaryId, baby = {} } = route.params ?? {};
    const isEditMode = mode === formMode.UPDATE;

    const url = `${apiPaths.BABIES}`;
    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        name: baby?.name,
        birthDate: baby?.birthDate,
        birthTime: baby?.birthTime,
        gender: baby?.gender,
        height: baby?.height,
        weight: baby?.weight,
    };

    const [babyPicture, setBabyPicture] = useState(null);
    const [removePicture, setRemovePicture] = useState(false);

    const { showPickerOptions, isPicking } = usePhotoPicker({
        onChange: setBabyPicture,
    });

    const handleSubmit = async (data) => {
        try {
            const { name, birthDate, birthTime, gender, weight, height } = data;
            const babyData = {
                name,
                birthDate,
                birthTime,
                gender,
                weight,
                height,
            };

            const result = await execute(
                isEditMode ? `${url}/${baby.id}` : url,
                isEditMode ? httpMethods.PUT : httpMethods.POST,
                isEditMode ? { ...babyData, removePicture } : { diaryId, ...babyData },
            );

            if (result && babyPicture) {
                const formData = new FormData();

                formData.append("picture", {
                    uri: babyPicture,
                    name: "baby-picture.jpg",
                    type: "image/jpeg",
                });

                await execute(
                    `${apiPaths.BABIES}/${result._id}/picture`,
                    httpMethods.PUT,
                    formData,
                );
            }

            const babyId = isEditMode ? baby.id : result._id;

            navigation.popTo(ROUTES.BABY, {
                diaryId,
                babyId,
                isBabyBorn: true,
            });
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { values, fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleSubmit,
        "baby",
        initialValues,
    );

    const isLoading = loading || isPicking;

    return (
        <FormWrapper loading={isLoading}>
            <FormHeaderContainer
                title={isEditMode ? "Update Baby Profile" : "Create Baby Profile"}
                subTitle={
                    isEditMode
                        ? "Keep your baby's details up to date."
                        : "Add your little one's details to your diary."
                }
            />
            {serverError ? <ServerError error={serverError} /> : null}
            <View style={styles.form}>
                <View style={styles.picture}>
                    <ProfilePicture
                        image={
                            babyPicture
                                ? { uri: babyPicture }
                                : baby?.picture?.url && !removePicture
                                    ? { uri: baby.picture.url }
                                    : require("../assets/images/welcome.png")
                        }
                        iconName="camera"
                        iconColor={theme.colors.white}
                        handlePress={showPickerOptions}
                    />
                    {(babyPicture || (baby?.picture?.url && !removePicture)) && (
                        <PressableTag
                            tagText="Delete picture"
                            handlePress={() => {
                                setBabyPicture(null);
                                setRemovePicture(true);
                            }}
                        />
                    )}
                </View>
                <FormInput
                    fieldName="name"
                    placeholder="Baby name"
                    fieldHandler={fieldHandler}
                    iconName="person-outline"
                    error={errors.name}
                    autoCapitalize="words"
                />
                <FormDatePickerInput
                    value={values.birthDate}
                    placeholder="Select date of birth"
                    maximumDate={new Date()}
                    error={errors.birthDate}
                    onChange={(value) =>
                        formHelpers.handleDateChange(fieldHandler, "birthDate", value)
                    }
                    onBlur={() => formHelpers.handleDateBlur(fieldHandler, "birthDate")}
                />
                <FormDatePickerInput
                    value={values.birthTime}
                    placeholder="Select time of the birth"
                    mode="time"
                    error={errors.birthTime}
                    onChange={(value) =>
                        formHelpers.handleDateChange(fieldHandler, "birthTime", value)
                    }
                    onBlur={() => formHelpers.handleDateBlur(fieldHandler, "birthTime")}
                />
                <FormSelectInput
                    fieldName="gender"
                    placeholder="Baby's gender"
                    fieldHandler={fieldHandler}
                    iconName="transgender-outline"
                    error={errors.gender}
                    options={babyGenderOptions.filter(
                        (o) => o.label !== "I don't know yet",
                    )}
                />
                <FormInput
                    fieldName="height"
                    placeholder="Height (cm)"
                    fieldHandler={fieldHandler}
                    iconName="resize-outline"
                    error={errors.height}
                    keyboardType="numeric"
                />
                <FormInput
                    fieldName="weight"
                    placeholder="Weight (kg)"
                    fieldHandler={fieldHandler}
                    iconName="scale-outline"
                    error={errors.weight}
                    keyboardType="numeric"
                />
            </View>
            <View style={styles.button}>
                <PrimaryButton
                    buttonText={primaryButtonText.SAVE}
                    disabled={disabledForm() || isLoading}
                    handlePress={submitHandler}
                />
            </View>
            <PressableText />
        </FormWrapper>
    );
}

const styles = StyleSheet.create({
    form: {
        gap: SPACING.md,
    },
    button: {
        marginTop: SPACING.lg,
    },
    picture: {
        alignItems: "center",
        gap: SPACING.md,
    },
});
