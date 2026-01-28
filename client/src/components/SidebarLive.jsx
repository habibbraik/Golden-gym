import { RiDashboard3Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { NavLink } from "react-router-dom";
import { linksSidebar } from "../utils/links";
import { MdLogout } from "react-icons/md";
import { useUserContext } from "../context/userContext";
const SidebarLive = () => {
  const{clearUser }=useUserContext()
  const navigate = useNavigate();
  const logoutUser = async () => {
    try {
      await customFetch.get("/auth/logout");
      toast.success("logout successfully");
      clearUser()
      return navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };
  return (
    <div className="bg-[#0F0F14] w-[20%] 2xl:w-fit  container fixed top-0 h-full  px-2 ">
      <div className="  ">
        <div className="max-w-md sm:max-w-xl lg:max-w-6xl  px-2 lg:px-0 flex-col items-center justify-center py-4">
          {/* <div>
                  {/* <Logo2/> */}
          <div></div>
          <div className="py-12">
            <ul className=" flex flex-col px-4 gap-y-8 select-none">
              <li className=" flex items-center   gap-x-4">
                {" "}
                <RiDashboard3Fill className="text-xl text-[#5B53FF]" />
                <h1 className="text-[#5B53FF] select-none  font-bold  text-lg">
                  Dashboard
                </h1>
              </li>
              {linksSidebar.map((link) => {
                const { text, path, icon } = link;
                return (
                  <NavLink className="text-[#9D9D9D]" to={path} key={text} end>
                    <li
                      className={`flex items-center gap-x-4  ${
                        path === "/dashboard/orders" ? "pb-4" : ""
                      }`}
                    >
                      {icon}
                      <h1 className="font-bold text-base ">{text}</h1>
                    </li>
                    {path === "/dashboard/orders" ? (
                      <hr className="text-white border-[1px] " />
                    ) : null}
                  </NavLink>
                );
              })}

              <NavLink
                onClick={logoutUser}
                className="text-[#9D9D9D]"
                to="/login"
                key="Log out"
                end
              >
                <li className="flex items-center gap-x-4 ">
                  <MdLogout className="text-xl  rotate-180 " />
                  <h1 className="font-bold text-[16px] active:text-white">
                    Log out
                  </h1>
                </li>
              </NavLink>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarLive;
