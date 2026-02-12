import NotificationService from "../../utils/NotificationService";
import InputField from "../../components/InputField";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { logInSchema } from "../../config/logInSchema";
import { usePostData } from "../../hooks/useAPIHooks";
import { useDispatch } from "react-redux";
import { setToken } from "../../store/slices/authSlice";
import { setUser } from "../../store/slices/userSlice";
import { data } from "react-router-dom";

const Login = ({ setSignUpLogIn, setPasswordResetFlag }) => {
  const { notifySuccess } = NotificationService();
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: yupResolver(logInSchema),
  });

  const { mutateAsync } = usePostData((formData: any) => {
    console.log("Logged-In Successfully...");
    setSignUpLogIn({ signUp: false, logIn: false });
    notifySuccess("Logged-In Successfully!");
    dispatch(
      setUser({
        id: formData?.data?.user?.id ?? "",
        name: formData?.data?.user?.name ?? "",
        email: formData?.data?.user?.email ?? "",
        address: formData?.data?.user?.address ?? "",
        photo: formData?.data?.user?.photo ?? "",
        phone: formData?.data?.user?.phone ?? "",
      })
    );
    dispatch(setToken(formData?.data?.token ?? ""));
    console.log("ServerResponseData: ", formData);
  });

  const logInhandler = async (formData: any) => {
    console.log(formData);
    await mutateAsync({
      endPoint: "users/login",
      data: { ...formData },
      isJSONPayload: true,
    });
  };

  return (
    <>
      <div
        id="loginModal"
        className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-20"
      >
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
          <div className="relative bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-8">
            <div className="absolute inset-0 opacity-10">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <pattern
                  id="pattern"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="5" cy="5" r="1" fill="white" />
                </pattern>
                <rect width="100" height="100" fill="url(#pattern)" />
              </svg>
            </div>
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-200"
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
            <h2 className="text-2xl font-bold text-white relative">
              Welcome Back!
            </h2>
            <p className="text-indigo-100 mt-1 relative">
              Please sign in to continue
            </p>
          </div>

          <div className="p-6 space-y-6">
            <FormProvider {...methods}>
              <form
                className="space-y-4"
                onSubmit={methods.handleSubmit(logInhandler)}
              >
                <div>
                  <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter email"
                  />
                  {methods.formState.errors?.email && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.email.message}
                    </p>
                  )}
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

                <div className="flex justify-end">
                  <a
                    href="#"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                    onClick={() => {
                      setPasswordResetFlag(true);
                      setSignUpLogIn({ signUp: false, logIn: false });
                    }}
                  >
                    Forgot your password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Sign in
                </button>
              </form>
            </FormProvider>
            <div className="relative py-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-2 bg-white text-sm text-gray-500">
                  Don't have an account?
                </span>
              </div>
            </div>

            <button
              className="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => {
                setSignUpLogIn({ signUp: true, logIn: false });
              }}
            >
              Create New Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
