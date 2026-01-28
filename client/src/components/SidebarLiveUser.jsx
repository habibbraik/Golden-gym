import { useEffect } from 'react';
import {useNavigate } from 'react-router-dom'
import { MdLogout } from "react-icons/md";
import  { linksSidebarUser }  from '../utils/links'
import { NavLink } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import  { useUserContext } from '../context/userContext'
const SidebarLiveUser = () => {
  const{clearUser }=useUserContext()
  const navigate = useNavigate();
  const logoutUser = async () => {
    try {
      await customFetch.get("/auth/logout");
            clearUser()
      toast.success("logout successfully");

      return navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };
  return (
    <div className="bg-[#0F0F14]  fixed top-0  w-[20%] xl:w-fit select-none px-2 ">
    <div className="container  h-full  ">
              <div className="max-w-md sm:max-w-xl flex h-full  mx-auto   flex-col   py-4">


             <div className="py-12 h-full">
        <ul className=" flex flex-col  gap-y-12">

              {linksSidebarUser.map((link)=>{
      const {text,path,icon}=link
      return(

        <NavLink  className='text-[#9D9D9D]' to={path} key={text} end >
        <li className={`flex items-center gap-x-4  ${path  === "/dashboard/orders" ? 'pb-4' :''}`}>
          {icon}
          <h1 className='font-bold text-base  '>{text}</h1>
        </li>
        {path === "/dashboard/orders" ?  <hr className="text-white border-[1px] "/> : null}
      </NavLink>

        )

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
  )
}

export default SidebarLiveUser
