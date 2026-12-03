import { StyleSheet, View } from "react-native";
import FormFooterContainer from "../components/form/FormFooterContainer";
import FormHeaderContainer from "../components/form/FormHeaderContainer";
import FormInput from "../components/form/FormInput";
import FormWrapper from "../components/form/FormWrapper";
import PrimaryButton from "../components/shared/PrimaryButton";
import ServerError from "../components/shared/ServerError";
import useAuthContext from "../contexts/auth/useAuthContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import { SPACING } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods, primaryButtonText } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";

export default function RegisterScreen() {
    const { userAuth } = useAuthContext();

    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        rePass: "",
    };

    const { fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleRegister,
        "register",
        initialValues,
    );

    const handleRegister = async (data) => {
        try {
            const { firstName, lastName, email, password } = data;
            const result = await execute(
                `${apiPaths.AUTH}/register`,
                httpMethods.POST,
                { firstName, lastName, email, password },
            );
            userAuth(result);
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    return (
        <FormWrapper loading={loading}>
            <FormHeaderContainer
                title="Create account"
                subTitle="Start your special journey with us."
            />
            {serverError ? <ServerError error={serverError} /> : null}
            <View style={styles.form}>
                <FormInput
                    fieldName="firstName"
                    placeholder="First name"
                    fieldHandler={fieldHandler}
                    iconName="person-outline"
                    error={errors.firstName}
                    autoCapitalize="words"
                />
                <FormInput
                    fieldName="lastName"
                    placeholder="Last name"
                    fieldHandler={fieldHandler}
                    iconName="person-outline"
                    error={errors.lastName}
                    autoCapitalize="words"
                />
                <FormInput
                    fieldName="email"
                    placeholder="Email"
                    fieldHandler={fieldHandler}
                    iconName="mail-outline"
                    error={errors.email}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <FormInput
                    fieldName="password"
                    placeholder="Password"
                    fieldHandler={fieldHandler}
                    iconName="lock-closed-outline"
                    error={errors.password}
                    isPassword
                />
                <FormInput
                    fieldName="rePass"
                    placeholder="Repeat password"
                    fieldHandler={fieldHandler}
                    iconName="lock-closed-outline"
                    error={errors.rePass}
                    isPassword
                />
                <View style={styles.button}>
                    <PrimaryButton
                        buttonText={primaryButtonText.REGISTER}
                        disabled={disabledForm() || loading}
                        handlePress={submitHandler}
                    />
                </View>
            </View>
            <FormFooterContainer text="Already have an account?" link="Login" />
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
