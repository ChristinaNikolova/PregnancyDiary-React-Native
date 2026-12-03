import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import FormInput from "../components/form/FormInput";
import FormWrapper from "../components/form/FormWrapper";
import ProfilePicture from "../components/profile/ProfilePicture";
import PressableTag from "../components/shared/PressableTag";
import PressableText from "../components/shared/PressableText";
import PrimaryButton from "../components/shared/PrimaryButton";
import ServerError from "../components/shared/ServerError";
import useAuthContext from "../contexts/auth/useAuthContext";
import useThemeContext from "../contexts/theme/useThemeContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import usePhotoPicker from "../hooks/usePhotoPicker";
import { SPACING } from "../theme";
import { apiPaths } from "../utils/constants/api";
import { httpMethods, primaryButtonText } from "../utils/constants/global";
import { logError } from "../utils/helpers/logger";

export default function UpdateProfileScreen() {
    const { theme } = useThemeContext();

    const navigation = useNavigation();
    const [profilePicture, setProfilePicture] = useState(null);
    const [removePicture, setRemovePicture] = useState(false);

    const { showPickerOptions, isPicking } = usePhotoPicker({
        onChange: setProfilePicture,
    });

    const { user, updateUser } = useAuthContext();
    const initialValues = {
        firstName: user.firstName,
        lastName: user.lastName,
    };

    const url = `${apiPaths.USERS}`;
    const { execute, loading, serverError } = useFetch();

    const handleUpdate = async (data) => {
        try {
            const { firstName, lastName } = data;
            const updateNamesResult = await execute(url, httpMethods.PUT, {
                firstName,
                lastName,
                removePicture,
            });
            updateUser(updateNamesResult);

            if (profilePicture) {
                const formData = new FormData();

                formData.append("picture", {
                    uri: profilePicture,
                    name: "profile-picture.jpg",
                    type: "image/jpeg",
                });

                const updatedPictureResult = await execute(
                    `${url}/picture`,
                    httpMethods.PUT,
                    formData,
                );
                updateUser(updatedPictureResult);
            }

            navigation.goBack();
        } catch (error) {
            logError(error.response?.data || error.message);
        }
    };

    const { fieldHandler, submitHandler, errors, disabledForm } = useForm(
        handleUpdate,
        "profile",
        initialValues,
    );

    const handlePress = showPickerOptions;

    const isLoading = loading || isPicking;

    return (
        <FormWrapper loading={isLoading}>
            <View style={styles.container}>
                <View style={styles.picture}>
                    <ProfilePicture
                        image={
                            profilePicture
                                ? { uri: profilePicture }
                                : user.picture?.url && !removePicture
                                    ? { uri: user.picture.url }
                                    : require("../assets/images/default_profile_image.png")
                        }
                        iconName="camera"
                        iconColor={theme.colors.white}
                        handlePress={handlePress}
                    />
                    {(profilePicture || (user.picture?.url && !removePicture)) && (
                        <PressableTag
                            tagText="Delete picture"
                            handlePress={() => {
                                setProfilePicture(null);
                                setRemovePicture(true);
                            }}
                        />
                    )}
                </View>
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
                </View>
                <PrimaryButton
                    buttonText={primaryButtonText.SAVE}
                    disabled={disabledForm() || isLoading}
                    handlePress={submitHandler}
                />
                <PressableText />
            </View>
        </FormWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: SPACING.xl,
        padding: SPACING.lg,
        paddingBottom: SPACING.xxxl,
    },
    picture: {
        alignItems: "center",
        gap: SPACING.md,
    },
    form: {
        gap: SPACING.md,
    },
});
