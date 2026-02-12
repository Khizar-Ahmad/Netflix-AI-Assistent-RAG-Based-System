import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AllRoutes } from "./routes/index";
import PrivateRoute from "./routes/PrivateRoute";
import { Toaster } from "react-hot-toast";
// import Header from "./components/common/Header";
import SideBar from "./components/SideBar/index";
// import { useToggle } from "react-use";
import ProtectedRoute from "./routes/ProtectedRoutes";
import Header from "./components/Header/Header";
// import GuardedRoute from "./routes/GuardedRoute";

const SwitchRoutes = () => {
  // const [isopen, setIsopen] = useToggle(true);
  // const toggleSidebar = () => setIsopen(!isopen);
  return (
    <Routes>
      {AllRoutes?.map((item, index) => (
        <Route
          key={index}
          path={item.path}
          element={
            item.isPrivate ? (
              <PrivateRoute >
                
                  {/* <SideBar /> */}
                  <main className="flex flex-col w-full overflow-hidden">
                    {/* <Header /> */}
                    <div className="">{item.page}</div>
                  </main>
                
              </PrivateRoute>
            ) : item.public ? (
              <main>{item.page}</main>
            ) : (
              <ProtectedRoute>
                <main>{item.page}</main>
              </ProtectedRoute>
            )
          }
        ></Route>
      ))}
    </Routes>
  );
};

function Router() {
  return (
    <div className="grow flex justify-center w-full mx-auto">
      <Toaster position="top-right" />
      <BrowserRouter>
        <SwitchRoutes />
      </BrowserRouter>
    </div>
  );
}

export default Router;