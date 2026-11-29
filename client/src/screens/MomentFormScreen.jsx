import { StyleSheet, View } from "react-native";
import FormWrapper from "../components/form/FormWrapper";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import ServerError from "../components/shared/ServerError";
import FormInput from "../components/form/FormInput";
import FormDatePickerInput from "../components/form/FormDatePickerInput";
import PrimaryButton from "../components/shared/PrimaryButton";
import ProfilePicture from "../components/profile/ProfilePicture";
import PressableTag from "../components/shared/PressableTag";
import { useState } from "react";
import useThemeContext from "../contexts/theme/useThemeContext";
import useFetch from "../hooks/useFetch";
import usePhotoPicker from "../hooks/usePhotoPicker";
import useForm from "../hooks/useForm";
import { formHelpers } from "../utils/helpers/form";
import { apiPaths } from "../utils/constants/api";
import { httpMethods } from "../utils/constants/global";
import { SPACING } from "../theme";

export default function MomentFormScreen({ route, navigation }) {
    const { theme } = useThemeContext();

    const { mode, diaryId, moment = {} } = route.params ?? {};
    const isEditMode = mode === "update";

    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        title: moment?.title,
        content: moment?.content,
        date: moment?.date,
    };

    const [picture, setPicture] = useState(null);
    const { showPickerOptions } = usePhotoPicker({
        onChange: setPicture,
    });

    // todo reuse formhelpers
    const { values, fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleSubmit,
        "moment",
        initialValues,
    );

    async function handleSubmit(data) {
        try {
            const { title, content, date } = data;
            const momentData = {
                title,
                content,
                date,
            };

            const result = await execute(
                isEditMode ? `${apiPaths.MOMENTS}/${moment.id}` : apiPaths.MOMENTS,
                isEditMode ? httpMethods.PUT : httpMethods.POST,
                isEditMode ? { ...momentData } : { diaryId, ...momentData },
            );

            if (result && picture) {
                const formData = new FormData();

                formData.append("picture", {
                    uri: picture,
                    name: "moment-picture.jpg",
                    type: "image/jpeg",
                });

                await execute(
                    `${apiPaths.MOMENTS}/${result._id}/picture`,
                    httpMethods.PUT,
                    formData,
                );
            }

            // todo popto, navigate???
            navigation.navigate("Moments", {
                diaryId,
            });
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    }

    // todo add loading to all save buttons
    return (
        <FormWrapper>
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
                    <ProfilePicture
                        image={
                            picture
                                ? { uri: picture }
                                : moment?.picture?.url
                                    ? { uri: moment.picture.url }
                                    : require("../assets/images/welcome.png")
                        }
                        iconName="camera"
                        iconColor={theme.colors.white}
                        handlePress={showPickerOptions}
                    />
                    {picture && (
                        <PressableTag
                            tagText="Delete picture"
                            handlePress={() => setPicture(null)}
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
                <FormInput
                    fieldName="content"
                    placeholder="Write about this special moment..."
                    fieldHandler={fieldHandler}
                    iconName="document-text-outline"
                    error={errors.content}
                    multiline
                    textAlignVertical="top"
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
            </View>
            <View style={styles.button}>
                <PrimaryButton
                    buttonText="Save"
                    disabled={disabledForm() || loading}
                    loading={loading}
                    handlePress={submitHandler}
                />
            </View>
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
