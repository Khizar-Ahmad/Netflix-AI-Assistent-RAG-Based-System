import * as yup from "yup";

export const signupSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  // confirmPassword: yup
  //   .string()
  //   .oneOf([yup.ref("password")], "Passwords must match")
  //   .required("Confirm Password is required"),
  // photo: yup
  //   .mixed()
  //   .test("fileType", "Only image files are allowed", (value) => {
  //     if (!value) return true; // Optional field
  //     return (
  //       value instanceof File &&
  //       ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(
  //         value.type
  //       )
  //     );
  //   }),
  // phone: yup.string().optional(),
  // address: yup.string().optional(),
});
