import * as yup from "yup";

export const otp_email_newPasswordSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  newPassword: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  otp: yup.string().required("OTP is required"),
});
