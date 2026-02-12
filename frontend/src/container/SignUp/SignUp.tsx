import TextArea from "../../components/TextArea";
import InputField from "../../components/InputField";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { FaCamera } from "react-icons/fa";
import { useState } from "react";
import { usePostData } from "../../hooks/useAPIHooks";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "../../config/signUpSchema";
import NotificationService from "../../utils/NotificationService";

const SignUp = ({ setSignUpLogIn }) => {

  const {notifySuccess} = NotificationService();
  const methods = useForm({
    resolver: yupResolver(signupSchema),
  });

  const { mutateAsync } = usePostData(() => {
    console.log("Data Submitted Successfully...");
    setSignUpLogIn({ signUp: false, logIn: false });
    notifySuccess('Account Created Successfully!');

  });

  const [selectedImage, setSelectedImage] = useState("");

  const createAccount = async (formData: any) => {
    console.log(formData);

    const payload = new FormData();
    payload.append("name", formData?.name);
    payload.append("email", formData?.email);
    payload.append("password", formData?.password);
    payload.append("confirmPassword", formData?.confirmPassword);
    payload.append("phone", formData?.phone || "");
    payload.append("address", formData?.address || "");
    payload.append("photo", formData?.photo || "");

    await mutateAsync({
      endPoint: "users/signUp",
      data: payload,
    });
  };

  return (
    <>
      {/* <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
        Open Sign Up Modal
      </button> */}

      <div
        id="signupModal"
        className="fixed z-20 inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center"
      >
        <div className="bg-white h-[90vh] rounded-lg shadow-xl w-full max-w-2xl mx-4 overflow-y-auto">
          <div className="bg-indigo-600 px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">
              Create Your Account
            </h2>
            <button
              className="text-white hover:text-gray-200"
              onClick={() => {
                setSignUpLogIn({ signUp: false, logIn: false });
              }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="p-6">
            <FormProvider {...methods}>
              <form
                className="space-y-6"
                onSubmit={methods.handleSubmit(createAccount)}
              >
                <div className="flex justify-center">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Profile Photo
                    </label>
                    <div className="mt-1 flex items-center space-x-4 ">
                      <div className="h-32 w-32 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                        <img
                          id="preview"
                          className="h-full w-full rounded-lg "
                          src={selectedImage || "icons8-change-user-100.png"}
                        />

                        <div className="flex text-sm text-gray-600">
                          <label
                            htmlFor="file-input"
                            className="absolute cursor-pointer rounded-md font-medium w-5 h-5  text-indigo-600 hover:text-indigo-500 top-1 right-1"
                          >
                            <FaCamera className="w-full h-full" />
                            <Controller
                              name="photo"
                              control={methods.control}
                              render={({ field }) => (
                                <input
                                  id="file-input"
                                  type="file"
                                  accept={"image/*"}
                                  className="opacity-0 absolute inset-0"
                                  onChange={(e) => {
                                    const target = e.target as HTMLInputElement;
                                    if (
                                      target.files &&
                                      target.files.length > 0
                                    ) {
                                      const file = target.files[0];
                                      field.onChange(file);
                                      setSelectedImage(
                                        URL.createObjectURL(file)
                                      );
                                    } else {
                                      field.onChange(null);
                                    }
                                  }}
                                />
                              )}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <InputField
                    name="name"
                    label="Full Name"
                    placeholder="Enter your name"
                  />
                  {methods.formState.errors?.name && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter your email"
                  />
                  {methods.formState.errors?.email && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <InputField
                    name="phone"
                    label="Phone Number"
                    placeholder="Contact Number"
                    redDot={false}
                  />
                </div>

                <div>
                  <InputField
                    name="password"
                    label="Password"
                    placeholder="Enter password"
                    togglePasswordVisibility={true}
                  />
                  {methods.formState.errors?.password && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <InputField
                    name="confirmPassword"
                    label="Confirm_Password"
                    placeholder="Enter confirm_password..."
                    togglePasswordVisibility={true}
                  />
                  {methods.formState.errors?.confirmPassword && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <div>
                  <TextArea name="address" rows={3} label="Address" />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Create Account
                  </button>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
