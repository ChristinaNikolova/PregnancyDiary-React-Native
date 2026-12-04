import { CommonActions } from "@react-navigation/native";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import FormDatePickerInput from "../components/form/FormDatePickerInput";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import FormInput from "../components/form/FormInput";
import FormWrapper from "../components/form/FormWrapper";
import FormPicture from "../components/moment/MomentPicture";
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
    formMode,
    httpMethods,
    primaryButtonText,
} from "../utils/constants/global";
import { formHelpers } from "../utils/helpers/form";
import { logError } from "../utils/helpers/logger";

export default function MomentFormScreen({ route, navigation }) {
    const { theme } = useThemeContext();

    const { mode, moment = {} } = route.params ?? {};
    const isEditMode = mode === formMode.UPDATE;

    const url = `${apiPaths.MOMENTS}`;
    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        title: moment?.title,
        content: moment?.content,
        date: moment?.date,
    };

    const [picture, setPicture] = useState(null);
    const [removePicture, setRemovePicture] = useState(false);

    const { showPickerOptions, isPicking } = usePhotoPicker({
        onChange: setPicture,
    });

    const handleSubmit = async (data) => {
        try {
            const { title, content, date } = data;

            const result = await execute(
                isEditMode ? `${url}/${moment.id}` : url,
                isEditMode ? httpMethods.PUT : httpMethods.POST,
                isEditMode
                    ? { title, content, date, removePicture }
                    : { title, content, date },
            );

            if (result && picture) {
                const formData = new FormData();

                formData.append("picture", {
                    uri: picture,
                    name: "moment-picture.jpg",
                    type: "image/jpeg",
                });

                await execute(
                    `${url}/${result._id}/picture`,
                    httpMethods.PUT,
                    formData,
                );
            }

            if (isEditMode) {
                navigation.replace(ROUTES.MOMENT_DETAILS, {
                    id: result._id,
                });
            } else {
                const rootNavigation = navigation.getParent();
                rootNavigation.dispatch(
                    CommonActions.reset({
                        index: 1,
                        routes: [
                            {
                                name: ROUTES.MAIN_NAVIGATOR,
                            },
                            {
                                name: ROUTES.MOMENTS_NAVIGATOR,
                                state: {
                                    index: 1,
                                    routes: [
                                        {
                                            name: ROUTES.MOMENTS,
                                        },
                                        {
                                            name: ROUTES.MOMENT_DETAILS,
                                            params: {
                                                id: result._id,
                                            },
                                        },
                                    ],
                                },
                            },
                        ],
                    }),
                );
            }
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { values, fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleSubmit,
        "moment",
        initialValues,
    );

    const isLoading = loading || isPicking;

    return (
        <FormWrapper loading={isLoading}>
            <FormHeaderContainer
                title={isEditMode ? "Edit your moment" : "Create a moment"}
                subTitle={
                    isEditMode
                        ? "Update your memory and keep your special pregnancy moments close."
                        : "Capture a special moment and create a memory to cherish forever."
                }
            />
            {serverError ? <ServerError error={serverError} /> : null}
            <View style={styles.form}>
                <View style={styles.picture}>
                    <FormPicture
                        image={
                            picture
                                ? { uri: picture }
                                : moment?.picture?.url && !removePicture
                                    ? { uri: moment.picture.url }
                                    : require("../assets/images/welcome.png")
                        }
                        iconName="camera"
                        iconColor={theme.colors.white}
                        handlePress={showPickerOptions}
                    />
                    {(picture || (moment?.picture?.url && !removePicture)) && (
                        <PressableTag
                            tagText="Delete picture"
                            handlePress={() => {
                                setPicture(null);
                                setRemovePicture(true);
                            }}
                        />
                    )}
                </View>
                <FormInput
                    fieldName="title"
                    placeholder="Give your moment a title"
                    fieldHandler={fieldHandler}
                    iconName="book-outline"
                    error={errors.title}
                />
                <FormDatePickerInput
                    value={values.date}
                    placeholder="When did this moment happen?"
                    maximumDate={new Date()}
                    error={errors.date}
                    onChange={(value) =>
                        formHelpers.handleDateChange(fieldHandler, "date", value)
                    }
                    onBlur={() => formHelpers.handleDateBlur(fieldHandler, "date")}
                />
                <FormInput
                    fieldName="content"
                    placeholder="Write about this special moment..."
                    fieldHandler={fieldHandler}
                    iconName="document-text-outline"
                    error={errors.content}
                    multiline
                    textAlignVertical="top"
                />
            </View>
            <View style={styles.button}>
                <PrimaryButton
                    buttonText={primaryButtonText.SAVE}
                    disabled={disabledForm() || isLoading}
                    handlePress={submitHandler}
                />
            </View>
            {isEditMode && <PressableText />}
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
