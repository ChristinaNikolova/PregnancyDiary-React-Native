import { useState } from "react";
import { Keyboard } from "react-native";
import { formHelpers } from "../utils/helpers/form";
import { validator } from "../utils/helpers/validator";

export default function useForm(callback, validatorName, initialValues) {
    const [values, setValues] = useState(initialValues);
    const [touched, setTouched] = useState({});
    const [errors, setErrors] = useState({});

    const fieldHandler = (fieldName) => {
        return {
            value: values[fieldName],
            onChange: (value) => changeHandler(fieldName, value),
            onChangeText: (value) => changeHandler(fieldName, value),
            onBlur: () => validateHandler(fieldName),
        };
    };

    const changeHandler = (fieldName, value) => {
        const newValues = {
            ...values,
            [fieldName]: value,
        };
        setValues(newValues);

        if (touched[fieldName]) {
            setErrors(validator[validatorName](newValues, touched));
        }
    };

    const validateHandler = (fieldName) => {
        if (!validatorName) return;

        const newTouched = {
            ...touched,
            [fieldName]: true,
        };
        setTouched(newTouched);
        const errors = validator[validatorName](values, newTouched);
        setErrors(errors);
    };

    const submitHandler = async () => {
        Keyboard.dismiss();
        const data = formHelpers.prepareData(values);
        await callback(data);
    };

    const disabledForm = () => {
        return (
            Object.values(values).some(
                (value) =>
                    value == null || (typeof value === "string" && !value.trim()),
            ) || Object.keys(errors).length > 0
        );
    };

    return {
        values,
        setValues,
        errors,
        submitHandler,
        fieldHandler,
        disabledForm,
    };
}
