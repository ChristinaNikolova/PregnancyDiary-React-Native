import { StyleSheet, View } from "react-native";
import FormDatePickerInput from "../components/form/FormDatePickerInput";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import FormInput from "../components/form/FormInput";
import FormSelectInput from "../components/form/FormSelectInput";
import FormWrapper from "../components/form/FormWrapper";
import PressableText from "../components/shared/PressableText";
import PrimaryButton from "../components/shared/PrimaryButton";
import ServerError from "../components/shared/ServerError";
import useDiaryContext from "../contexts/diary/useDiaryContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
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

export default function DiaryFormScreen({ navigation, route }) {
    const { mode, diary = {} } = route.params ?? {};
    const isEditMode = mode === formMode.UPDATE;

    const { refreshDiary } = useDiaryContext();

    const url = `${apiPaths.DIARIES}`;
    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        title: diary?.title,
        description: diary?.description,
        dueDate: diary?.dueDate,
        gender: diary?.gender,
    };

    const handleSubmit = async (data) => {
        try {
            const { title, description, dueDate, gender } = data;
            const diaryData = {
                title,
                description,
                dueDate,
                gender,
            };

            await execute(
                isEditMode ? `${url}/${diary.id}` : url,
                isEditMode ? httpMethods.PUT : httpMethods.POST,
                diaryData,
            );

            if (!isEditMode) {
                await refreshDiary();
            }

            if (isEditMode) {
                navigation.navigate(ROUTES.MAIN_NAVIGATOR, {
                    screen: ROUTES.DIARIES,
                });
            } else {
                navigation.navigate(ROUTES.MAIN_NAVIGATOR);
            }
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { values, fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleSubmit,
        "diary",
        initialValues,
    );

    return (
        <FormWrapper loading={loading}>
            <FormHeaderContainer
                title={isEditMode ? "Edit your diary" : "Create your diary"}
                subTitle={
                    isEditMode
                        ? "Update your diary details and keep your pregnancy journey up to date."
                        : "Let's start your pregnancy journey together."
                }
            />
            {serverError ? <ServerError error={serverError} /> : null}
            <View style={styles.form}>
                <FormInput
                    fieldName="title"
                    placeholder="Diary title"
                    fieldHandler={fieldHandler}
                    iconName="book-outline"
                    error={errors.title}
                />
                <FormDatePickerInput
                    value={values.dueDate}
                    placeholder="Select your due date"
                    minimumDate={new Date()}
                    error={errors.dueDate}
                    onChange={(value) =>
                        formHelpers.handleDateChange(fieldHandler, "dueDate", value)
                    }
                    onBlur={() => formHelpers.handleDateBlur(fieldHandler, "dueDate")}
                />
                <FormSelectInput
                    fieldName="gender"
                    placeholder="Baby's gender"
                    fieldHandler={fieldHandler}
                    iconName="transgender-outline"
                    error={errors.gender}
                    options={babyGenderOptions}
                />
                <FormInput
                    fieldName="description"
                    placeholder="Tell us a little about your journey..."
                    fieldHandler={fieldHandler}
                    iconName="document-text-outline"
                    error={errors.description}
                    multiline
                    textAlignVertical="top"
                />
            </View>
            <View style={styles.button}>
                <PrimaryButton
                    buttonText={primaryButtonText.SAVE}
                    disabled={disabledForm() || loading}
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
});
