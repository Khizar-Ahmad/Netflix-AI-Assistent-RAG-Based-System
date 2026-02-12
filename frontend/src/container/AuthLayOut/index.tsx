import { useState } from "react";
import SignUp from "../SignUp/SignUp";
import Login from "../Login";
import PasswordResetModal from "../PasswordResetModal/index";
import OTP_Email_NewPassword from "../PasswordResetModal/OTP_Email_NewPassword_modal";
import SubscriptionPlans from "../../components/SubscriptionPlans/SubscriptionPlansModal";
import { usePostData } from "../../hooks/useAPIHooks";
import { FormProvider, useForm } from "react-hook-form";
import { logInSchema } from "../../config/logInSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { setUser } from "../../store/slices/userSlice";
import { useDispatch } from "react-redux";
import { setToken } from "../../store/slices/authSlice";
import NotificationService from "../../utils/NotificationService";
import { signupSchema } from "../../config/signUpSchema";
const AuthLayOut = () => {
  // const [signUpLogIn, setSignUpLogIn] = useState({
  //   signUp: false,
  //   logIn: false,
  // });
  const dispatch = useDispatch();
  const { notifySuccess } = NotificationService();

  const methods = useForm({
    resolver: yupResolver(logInSchema),
  });
  const methods2 = useForm({
    resolver: yupResolver(signupSchema),
  });
  const [passwordResetFlag, setPasswordResetFlag] = useState(false);
  const [otpEmailNewPasswordFlag, setOtpEmailNewPasswordFlag] = useState(false);

  const [modalsFlag, setModalsFlag] = useState(true);

  const { mutateAsync } = usePostData((formData: any) => {
    if (formData?.type_) {
      console.log("Data Submitted Successfully...");

      notifySuccess("Account Created Successfully!");
      setModalsFlag(false);
      return;
    }
    console.log("Logged-In Successfully...");
    notifySuccess("Logged-In Successfully!");
    dispatch(
      setUser({
        id: formData?.id ?? "",
        name: formData?.name ?? "",
        email: formData?.email ?? "",
        // address: formData?.data?.user?.address ?? "",
        // photo: formData?.data?.user?.photo ?? "",
        // phone: formData?.data?.user?.phone ?? "",
      }),
    );
    dispatch(setToken(formData?.token ?? ""));
    console.log("ServerResponseData: ", formData);
  });

  const logInhandler = async (formData: any) => {
    console.log(formData);
    if (formData.name) {
      await mutateAsync({
        endPoint: "users/signup",
        data: { ...formData },
        isJSONPayload: true,
      });
    } else {
      await mutateAsync({
        endPoint: "users/login",
        data: { ...formData },
        isJSONPayload: true,
      });
    }
  };

  const open_close_models = () => {
    setModalsFlag(!modalsFlag);
  };
  return (
    <>
      {/* {signUpLogIn?.signUp && <SignUp setSignUpLogIn={setSignUpLogIn} />}
      {signUpLogIn?.logIn && (
        <Login
          setSignUpLogIn={setSignUpLogIn}
          setPasswordResetFlag={setPasswordResetFlag}
        />
      )}
      {passwordResetFlag && (
        <PasswordResetModal
          setPasswordResetFlag={setPasswordResetFlag}
          setOtpEmailNewPasswordFlag={setOtpEmailNewPasswordFlag}
        />
      )}
      {otpEmailNewPasswordFlag && (
        <OTP_Email_NewPassword
          setOtpEmailNewPasswordFlag={setOtpEmailNewPasswordFlag}
        />
      )} */}

      {/* <!-- Auth Page --> */}
      <div
        id="authPage"
        className="gradient-bg h-screen w-screen flex items-center justify-center"
      >
        <div className="glass rounded-3xl p-8 w-full max-w-md mx-4 shadow-2xl">
          {/* <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome to AI Chat
            </h1>
            <p className="text-gray-200">
              Your intelligent conversation partner
            </p>
          </div> */}

          <div className="text-center mb-8">
            <svg
              className="w-32 h-12 mx-auto mb-4"
              viewBox="0 0 111 30"
              fill="#E50914"
            >
              <path d="M105.06233,14.2806261 L110.999156,30 L110.999156,30 L105.06233,14.2806261 L105.06233,14.2806261 Z M90.4686475,0 L90.4686475,0 L99.1210461,30 L99.1210461,30 L90.4686475,0 L90.4686475,0 Z M81.9055207,26.93396 L77.9186241,15.2799861 L77.9186241,15.2799861 L81.9055207,26.93396 L81.9055207,26.93396 Z M69.3679191,2.57709585 L69.3679191,2.57709585 L73.7862344,17.7038781 L73.7862344,17.7038781 L69.3679191,2.57709585 L69.3679191,2.57709585 Z M64.2496954,10.5425138 L58.3099719,0 L58.3099719,0 L64.2496954,10.5425138 L64.2496954,10.5425138 Z M45.3435726,4.14089213 L45.3435726,4.14089213 L48.4370874,15.5050122 L48.4370874,15.5050122 L45.3435726,4.14089213 L45.3435726,4.14089213 Z M30.749836,15.5054004 L30.749836,15.5054004 L33.8433508,4.14093571 L33.8433508,4.14093571 L30.749836,15.5054004 L30.749836,15.5054004 Z M17.3139006,26.4901875 L17.3139006,26.4901875 L20.4074154,37.8557219 L20.4074154,37.8557219 L17.3139006,26.4901875 L17.3139006,26.4901875 Z M0,38.3229764 L0,38.3229764 L5.85277915,20.3341737 L5.85277915,20.3341737 L0,38.3229764 L0,38.3229764 Z M112.306232,34.1797763 L107.128424,17.8366616 L107.128424,17.8366616 L112.306232,34.1797763 L112.306232,34.1797763 Z" />
            </svg>
            <h1 className="text-3xl font-bold text-white mb-2">
              Netflix Tech Intelligence
            </h1>
            <p className="text-gray-300">
              Internal AI assistant for engineering insights
            </p>
          </div>

          {/* <!-- Login Form --> */}
          {!modalsFlag && (
            <form action="" onSubmit={methods.handleSubmit(logInhandler)}>
              <div id="loginForm">
                <div className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="loginEmail"
                      {...methods.register("email")}
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="your@email.com"
                    />
                    {methods?.formState?.errors?.email && (
                      <p>{methods.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      id="loginPassword"
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="••••••••"
                      {...methods.register("password")}
                    />
                    {methods?.formState?.errors?.password && (
                      <p>{methods.formState.errors.password.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full netflix-red text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105"
                  >
                    Sign In
                  </button>
                </div>
                <p className="text-center text-white mt-6">
                  Don't have an account?
                  <a
                    href="#"
                    className="font-bold underline hover:text-gray-200"
                    onClick={open_close_models}
                  >
                    Sign Up
                  </a>
                </p>
              </div>
            </form>
          )}

          {/* <!-- Signup Form --> */}
          {modalsFlag && (
            <form action="" onSubmit={methods2.handleSubmit(logInhandler)}>
              <div id="signupForm">
                <div className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="signupName"
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter Your Name"
                      {...methods2.register("name")}
                    />
                    {methods2?.formState?.errors?.name && (
                      <p>{methods2.formState.errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="signupEmail"
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="your@email.com"
                      {...methods2.register("email")}
                    />
                    {methods2?.formState?.errors?.email && (
                      <p>{methods2.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      id="signupPassword"
                      className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="••••••••"
                      {...methods2.register("password")}
                    />
                    {methods2?.formState?.errors?.password && (
                      <p>{methods2.formState.errors.password.message}</p>
                    )}
                  </div>
                  <button className="w-full netflix-red text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105">
                    Create Account
                  </button>
                </div>
                <p className="text-center text-white mt-6">
                  Already have an account?
                  <a
                    href="#"
                    className="font-bold underline hover:text-gray-200"
                    onClick={open_close_models}
                  >
                    Sign In
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* <!-- Chat Application --> */}
      {/* <div id="chatApp" className=" h-screen flex bg-gray-900">
     
        <div
          id="sidebar"
          className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col"
        >
         
          <div className="p-4 border-b border-gray-700">
            // <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition duration-300 transform hover:scale-105">
            //   + New Chat
            // </button>
            <button className="w-full netflix-red text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105">
    + New Chat
</button>
          </div>

         
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <div id="chatHistory"></div>
          </div>

          
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center space-x-3">
              // <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              <div className="w-10 h-10 netflix-red rounded-full flex items-center justify-center text-white font-bold">
                <span id="userInitial">K</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium" id="userName">
                  Khizar Ahmad
                </p>
                <p className="text-gray-400 text-sm">Free Plan</p>
              </div>
              <button className="text-gray-400 hover:text-white">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

      
        <div className="flex-1 flex flex-col">
         
          <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
            <h2 className="text-white text-xl font-bold" id="chatTitle">
              New Conversation
            </h2>
            <button className="text-gray-400 hover:text-white lg:hidden">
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
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>

          
          <div
            id="messagesContainer"
            className="flex-1 overflow-y-auto p-6 space-y-6"
          >
            
            <div className="text-center py-20">
              // <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full mb-4">
              <div class="inline-block netflix-red p-4 rounded-full mb-4">
                <svg
                  className="w-12 h-12 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                How can I help you today?
              </h3>
              <p className="text-gray-400">
                Ask me anything and I'll do my best to assist you.
              </p>
            </div>
          </div>

         
          <div className="bg-gray-800 border-t border-gray-700 p-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-4 bg-gray-700 rounded-lg p-2">
                <input
                  type="text"
                  id="messageInput"
                  placeholder="Type your message here..."
                  className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none px-4 py-2"
                  // onkeypress="handleKeyPress(event)"
                />
                // <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-lg hover:opacity-90 transition duration-300 transform hover:scale-105">
                <button className="netflix-red text-white p-3 rounded-lg transition duration-300 transform hover:scale-105">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <footer className="bg-gray-800">
        {/* <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="text-white">
              &copy; 2025 ExpenseTracker. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Terms
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Contact
              </a>
            </div>
          </div>
        </div> */}
      </footer>
    </>
  );
};

export default AuthLayOut;
