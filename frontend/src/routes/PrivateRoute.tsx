import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }: any) => {
  const { token } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();

  // return children;
  return token ? (
    children
  ) : (
    <Navigate
      to={'/'}
    />
  );
};

export default PrivateRoute;
