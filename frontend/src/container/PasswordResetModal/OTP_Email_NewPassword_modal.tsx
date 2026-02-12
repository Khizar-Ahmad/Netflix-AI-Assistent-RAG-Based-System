import { FormProvider, useForm } from "react-hook-form";
import InputField from "../../components/InputField";
import { otp_email_newPasswordSchema } from "../../config/otp_email_newPassword";
import { yupResolver } from "@hookform/resolvers/yup";
import NotificationService from "../../utils/NotificationService";
import { usePostData } from "../../hooks/useAPIHooks";

const OTP_Email_NewPassword = ({ setOtpEmailNewPasswordFlag }) => {
  const methods = useForm({
    resolver: yupResolver(otp_email_newPasswordSchema),
  });

  const { notifySuccess } = NotificationService();

  const { mutateAsync: sendData } = usePostData(() => {
    setOtpEmailNewPasswordFlag(false);
    notifySuccess("Password Changed successfully!");
  });

  const resetPasswordHandler = async(formData: any) => {
    console.log("Payload: ", formData);
      await sendData({
        endPoint: 'users/verify-otp-resetPassword',
        data: formData,
        isJSONPayload: true
      })
  };

  return (
    <div className="fixed inset-0 z-30 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
        <div className="p-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
            <p className="text-gray-500 mt-2">
              Please fill in your information to reset your password
            </p>
          </div>
          <FormProvider {...methods}>
            <form
              className="space-y-6"
              onSubmit={methods.handleSubmit(resetPasswordHandler)}
            >
              <div className="relative">
                <InputField
                  name="email"
                  label="Email Address"
                  placeholder="Enter your email address..."
                />
                {methods.formState.errors?.email && (
                  <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                    {methods.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="relative">
                <InputField name="otp" label="OTP" placeholder="Enter OTP..." />
                {methods.formState.errors?.otp && (
                  <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                    {methods.formState.errors.otp.message}
                  </p>
                )}
              </div>

              <div className="relative">
                <InputField
                  name="newPassword"
                  label="New Password"
                  placeholder="Enter new password..."
                />
                {methods.formState.errors?.newPassword && (
                  <p className="text-red-600 text-xs mt-1 ml-1 font-serif tracking-wider">
                    {methods.formState.errors.newPassword.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium transition-colors"
              >
                Reset Password
              </button>
            </form>
          </FormProvider>
          <button
            className="w-full mt-4 text-gray-600 hover:text-gray-800 text-sm font-medium"
            onClick={() => {
              setOtpEmailNewPasswordFlag(false);
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTP_Email_NewPassword;
