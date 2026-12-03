import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import FormInput from "../components/form/FormInput";
import FormWrapper from "../components/form/FormWrapper";
import PressableText from "../components/shared/PressableText";
import PrimaryButton from "../components/shared/PrimaryButton";
import ServerError from "../components/shared/ServerError";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import { SPACING } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods, primaryButtonText } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";

export default function UpdateWeekScreen({ route, navigation }) {
    const id = route.params.id;

    const url = `${apiPaths.WEEKS}/${id}`;
    const { values: data, execute, loading, serverError } = useFetch(url);

    const initialValues = {
        myWeight: data?.myWeight,
        myBellySize: data?.myBellySize,
    };

    const handleUpdate = async (data) => {
        try {
            const { myWeight, myBellySize } = data;

            await execute(url, httpMethods.PUT, {
                myWeight,
                myBellySize,
            });

            navigation.goBack();
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { fieldHandler, submitHandler, errors, setValues } = useForm(
        handleUpdate,
        null,
        initialValues,
    );

    useEffect(() => {
        if (data) {
            setValues({
                myWeight: String(data.myWeight ?? ""),
                myBellySize: String(data.myBellySize ?? ""),
            });
        }
    }, [data, setValues]);

    return (
        <FormWrapper loading={loading}>
            <FormHeaderContainer
                title="Update Measurements"
                subTitle={data?.title + " week"}
            />
            {serverError ? <ServerError error={serverError} /> : null}
            {loading ? (
                <ActivityIndicator />
            ) : data ? (
                <>
                    <View style={styles.form}>
                        <FormInput
                            fieldName="myBellySize"
                            placeholder="My belly size (cm)"
                            fieldHandler={fieldHandler}
                            iconName="resize-outline"
                            error={errors.myBellySize}
                            keyboardType="numeric"
                        />
                        <FormInput
                            fieldName="myWeight"
                            placeholder="My weight (kg)"
                            fieldHandler={fieldHandler}
                            iconName="scale-outline"
                            error={errors.myWeight}
                            keyboardType="numeric"
                        />
                    </View>
                    <View style={styles.button}>
                        <PrimaryButton
                            buttonText={primaryButtonText.SAVE}
                            disabled={loading}
                            handlePress={submitHandler}
                        />
                    </View>
                    <PressableText />
                </>
            ) : null}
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
