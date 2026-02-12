import { FormProvider, useForm } from "react-hook-form";
import InputField from "../../components/InputField";
import { resetPassword_EmailSchema } from "../../config/resetPasswordEmailSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { usePostData } from "../../hooks/useAPIHooks";
import NotificationService from "../../utils/NotificationService";
const PasswordResetModal = ({
  setPasswordResetFlag,
  setOtpEmailNewPasswordFlag,
}: any) => {

  const {notifySuccess} = NotificationService();

  const methods = useForm({
    resolver: yupResolver(resetPassword_EmailSchema),
  });


  const {mutateAsync:sendData} = usePostData(()=>{
    setPasswordResetFlag(false);
    setOtpEmailNewPasswordFlag(true);
    notifySuccess('OTP successfully recieved!');
  });

  const getOTPFromServer = async(formData:any) => {

    console.log(formData);
    await sendData({
      endPoint:'users/sendResetEmail',
      data: formData,
      isJSONPayload:true
    })

  };

  return (
    <div
      id="password-reset-modal"
      aria-hidden="true"
      className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full h-full  inset-0 bg-gray-900 bg-opacity-50"
    >
      <div className="relative p-4 w-full max-w-md max-h-full top-20 left-1/2">
        <div className="relative bg-white rounded-lg shadow">
          <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t">
            <h3 className="text-xl font-semibold text-gray-900">
              Reset Password
            </h3>
            <button
              type="button"
              className="end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
              data-modal-hide="password-reset-modal"
              onClick={() => {
                setPasswordResetFlag(false);
              }}
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>

          <div className="p-4 md:p-5">
            <FormProvider {...methods}>
              <form
                className="space-y-4"
                action="#"
                onSubmit={methods.handleSubmit(getOTPFromServer)}
              >
                <div>
                  <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter your email address..."
                  />
                  {methods.formState.errors?.email && (
                    <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                      {methods.formState.errors.email.message}
                    </p>
                  )}
                </div>
                <p className="text-sm text-gray-500">
                  Enter your email address and we'll send you instructions to
                  reset your password.
                </p>

                <div
                  id="success-message"
                  className="hidden p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50"
                >
                  <span className="font-medium">Success!</span> Reset
                  instructions have been sent to your email.
                </div>

                <div
                  id="error-message"
                  className="hidden p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50"
                >
                  <span className="font-medium">Error!</span> Something went
                  wrong. Please try again.
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                  >
                    Send
                  </button>
                  <button
                    type="button"
                    className="w-full text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10"
                    data-modal-hide="password-reset-modal"
                    onClick={() => {
                      setPasswordResetFlag(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordResetModal;
