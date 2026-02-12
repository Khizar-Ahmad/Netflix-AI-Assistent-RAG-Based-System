import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FiLogOut } from "react-icons/fi";
import { setToken } from "../../store/slices/authSlice";
import { setUser } from "../../store/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { imageBaseUrl } from "../../api/endPoints";

const Header = () => {
  // let dummyArray = [1, 2, 3, 1, 2];
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state?.user);
  console.log("User Data:", user);
  // const user = {name: 'Khizar Ahmad',profile_picture:''}
  const handleLogOut = () => {
    dispatch(setToken(""));
    dispatch(setUser({}));
  };
  return (
    <nav className="">
      {/* {!isSidebarOpen && ( */}
      <div
        className="bg-black/40 lg:hidden fixed inset-0 z-10 block w-screen h-screen transition-all duration-500"
        //   onClick={toggle}
      />
      {/* )} */}

      <div className="flex justify-between items-center py-3 px-3 sm:px-7 shadow-navbar">
        <div className="flex  gap-x-3 items-center">
          <div className="flex items-center">
            {/* {!isSidebarOpen ? (
              <HiOutlineMenuAlt2
                className="lg:block text-dark-red hidden p-1 mx-2 text-3xl cursor-pointer"
                onClick={toggle}
              />
            ) : null}
            <HiOutlineMenuAlt2
              className="lg:hidden sm:mx-4 text-dark-red block text-xl cursor-pointer"
              onClick={toggle}
            /> */}
          </div>

          {/* <p className="text-base font-normal text-black3">
            <BreadCrumbs />
          </p> */}
        </div>
        <div className="flex gap-4 items-center justify-center">
          <div
            className="size-6 relative cursor-pointer"
            title="Notification"
            // onClick={() => {
            //   navigate(
            //     `${
            //       user.role === AppRolesEN.company
            //         ? employeeLinks.notifications
            //         : adminLinks.notifications
            //     }`
            //   );
            // }}
          >
            <IoNotificationsOutline className="text-black3  size-6" />
            {/* {dummyArray.length > 0 && (
              <div
                className={
                  dummyArray.length <= 99
                    ? `px-[2px] py-[2px] min-w-5 min-h-5 flex items-center justify-center text-white bg-red-500 absolute rounded-full -top-2 -right-2 text-xs`
                    : `px-[2px] py-[4px] min-w-5 min-h-5 flex items-center justify-center text-white bg-red-500 absolute rounded-full -top-[10px] -right-2 text-[10px]`
                }
              >
                <span>{dummyArray.length}</span>
              </div>
            )} */}
          </div>

          <Menu as="div" className="relative">
            <MenuButton className="flex gap-2 items-start appearance-none outline-none">
              <div>
                {user?.user?.photo ? (
                  <img
                    src={`${imageBaseUrl}${user?.user?.photo}`}
                    alt=""
                    className=" w-10 h-10 rounded-full"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-8 font-medium border border-gray-8">
                    {user?.user?.name
                      ? `${user.user.name.split(" ")[0]?.[0] || ""}${
                          user.user.name.split(" ")[1]?.[0] || ""
                        }`
                      : "?"}
                  </div>
                )}
              </div>
            </MenuButton>

            <MenuItems className="absolute right-0 mt-3 w-64 bg-white shadow-nav rounded-lg z-10 ">
              <MenuItem>
                {() => (
                  <li
                    onClick={handleLogOut}
                    className={`cursor-pointer px-4 py-3 text-black flex items-center justify-start gap-2 outline-none shadow-xl`}
                  >
                    <FiLogOut size={16} className="text-black-4" /> Log Out
                  </li>
                )}
              </MenuItem>
            </MenuItems>
          </Menu>
        </div>
      </div>
    </nav>
  );
};

export default Header;
