import toast from "react-hot-toast";

 const NotificationService = () => {
  const notifySuccess = (message: string) => {
    toast.success(message);
  };

  const notifyError = (message: string) => {
    toast.error(message);
  };

  const notifyLoading = (message: string) => {
    toast.loading(message);
  };

  return { notifySuccess, notifyLoading, notifyError };
};

export default NotificationService;
