import { useRef, useState } from "react";
import { validateLogin } from "@/validations/loginValidation";
import { useLoginMutation } from "./mutations/useAuthenticateUser";

export const useLoginForm = (isGuestLoggingIn) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const loginSubmissionRef = useRef(false);
  const { mutate, isError, error, isPending } = useLoginMutation();
  const loginErrorMessage =
    error?.response?.data?.message ||
    error?.message ||
    "An error occurred during log-in.";

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const onSubmitLogInData = (event) => {
    event.preventDefault();

    if (loginSubmissionRef.current || isPending || isGuestLoggingIn) {
      return;
    }

    const nextErrors = validateLogin(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // The ref also blocks repeated submits before React renders isPending.
    loginSubmissionRef.current = true;
    mutate(
      { email: formData.email.trim(), password: formData.password },
      {
        onSettled: () => {
          loginSubmissionRef.current = false;
        },
      },
    );
  };

  return {
    formData,
    errors,
    handleFieldChange,
    onSubmitLogInData,
    isPending,
    isError,
    loginErrorMessage,
  };
};
