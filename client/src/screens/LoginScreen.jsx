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

export default function LoginScreen() {
    const { userAuth } = useAuthContext();

    const { execute, loading, serverError } = useFetch();

    const initialValues = {
        email: "",
        password: "",
    };

    const handleLogin = async (data) => {
        try {
            const { email, password } = data;
            const result = await execute(`${apiPaths.AUTH}/login`, httpMethods.POST, {
                email,
                password,
            });
            userAuth(result);
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleLogin,
        "login",
        initialValues,
    );

    return (
        <FormWrapper loading={loading}>
            <FormHeaderContainer
                title="Login"
                subTitle="Welcome back! Your journey continues here."
            />
            {serverError ? <ServerError error={serverError} /> : null}
            <View style={styles.form}>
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
                <View style={styles.button}>
                    <PrimaryButton
                        buttonText={primaryButtonText.LOGIN}
                        disabled={disabledForm() || loading}
                        handlePress={submitHandler}
                    />
                </View>
            </View>
            <FormFooterContainer
                text="Don't have an account yet? Sign up"
                link="Register"
            />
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
