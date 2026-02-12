// import items from "./addons/sideBarItemsUsers";
import { NavLink } from "react-router-dom";
import items from "./addons/sideBarItemsUsers";
import { cn } from "../../utils/utils";
const SideBar = () => {
  return (
    <aside
      className={
        `w-full  transition-all duration-300 absolute left-0 lg:relative h-full z-20 lg:max-w-[220px]`
        //     ${
        //     isopen ? "lg:max-w-[220px] max-w-0" : "lg:max-w-0 max-w-[220px]"
        //   }`
      }
    >
      <div
        className={`w-full bg-blue-900 overflow-auto scrollbar-hide scrollbar transition-all fixed shadow-custom duration-300 h-full bg-darkblue lg:max-w-[220px] `}
        // ${
        //   isopen ? "lg:max-w-[220px] max-w-0" : "lg:max-w-0 max-w-[220px]"
        // }`
      >
        {/* <div
              className={`flex items-center justify-center size-10 absolute top-4 right-0 cursor-pointer`}
            //   onClick={toggle}
            >
              <div className="bg-white/10 rounded-full size-6 flex justify-center items-center">
                <IoChevronBack className="text-white size-4" />
              </div>
            </div> */}
        <img
          src="icons8-exodus-logo-144.png"
          alt="Sds360"
          className="w-[142px] mt-6 mb-5 mx-4"
        />
        <div className="flex flex-col gap-1 mx-4">
          {items && (
            <div className="mt-2 flex flex-col gap-2">
              {items.map((child, childIndex) => (
                <NavLink
                  key={childIndex}
                  to={child.link}
                  className={({ isActive }) =>
                    cn(
                      "text-base px-4 py-2 text-white mt-1 flex gap-3 items-center",
                      isActive
                        ? "font-medium bg-white/10 rounded-md"
                        : "font-normal bg-transparent"
                    )
                  }
                >
                 {child.icon} {child.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
