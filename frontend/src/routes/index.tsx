import Dashboard from "../pages/Dashboard/main";
import AuthLayout from "../pages/AuthLayout";
import Income from "../pages/Incomes/Main";
import PaymentSuccessModal from "../pages/PaymentSucces/PaymentSuccessModal";
export interface RouteIF {
    path: string;
    page: JSX.Element;
    isPrivate: boolean;
    public?: boolean;
  }

  export const AllRoutes: RouteIF[] = [
        {
            path: '/',
            page: <AuthLayout/>,
            isPrivate:false
        },
        {
            path: '/dashboard',
            page: <Dashboard/>,
            isPrivate:true
        },
        {
            path: '/income',
            page: <Income/>,
            isPrivate:true
        },
        {
            path: '/payment_success',
            page: <PaymentSuccessModal/>,
            isPrivate:true
        }
  ];