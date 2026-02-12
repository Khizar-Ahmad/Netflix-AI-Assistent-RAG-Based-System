import * as yup from "yup";

export const resetPassword_EmailSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});
