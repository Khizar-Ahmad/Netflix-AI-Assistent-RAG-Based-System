// import { adminLinks, employeeLinks } from "@/static/appLinks";

// import { AppRolesEN } from "@/utils/utils";
import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { token } = useSelector((state: any) => state.auth);
  const { user } = useSelector((state: any) => state.user);

  // return <Navigate to={"/dashboard"} />;
  return token ? (
    <Navigate
      to={
       '/dashboard'
      }
    />
  ) : (
    children
  );
};

export default ProtectedRoute;
