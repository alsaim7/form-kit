import { useState } from "react";

export default function useForm({
    initialValues = {},
    required = [],
    validators = {},
    onSubmit,
}) {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [formError, setFormError] = useState("");
    const [loading, setLoading] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        setTouched((prev) => ({
            ...prev,
            [name]: true,
        }));
    };

    const validate = () => {
        const newErrors = {};

        required.forEach((field) => {
            if (!values[field]?.toString().trim()) {
                newErrors[field] = "This field is required";
            }
        });

        Object.keys(validators).forEach((field) => {
            const error = validators[field]?.(values[field], values);
            if (error) newErrors[field] = error;
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            setFormError("Please fix the errors in the form.");
            return false;
        }

        setFormError("");
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        try {
            await onSubmit(values);

            setSnackbar({
                open: true,
                message: "Submitted successfully",
                severity: "success",
            });

            resetForm();
        } catch (err) {
            console.error(err);

            setSnackbar({
                open: true,
                message: "Something went wrong",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
        setFormError("");
    };

    const closeSnackbar = (_, reason) => {
        if (reason === "clickaway") return;
        setSnackbar((p) => ({ ...p, open: false }));
    };

    return {
        values,
        errors,
        touched,
        formError,
        loading,
        snackbar,
        handleChange,
        handleSubmit,
        closeSnackbar,
        resetForm,
        setValues,
    };
}