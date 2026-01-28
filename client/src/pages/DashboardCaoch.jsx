/* eslint-disable react/no-unescaped-entities */
import { useEffect } from "react";
import { Loading3 } from "../components";
import { SideBarCaoch } from '../components'
import { IoIosArrowDown } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
import { FaUserPlus } from "react-icons/fa6";
import { useUserContext } from "../context/userContext";
import { FaUser } from "react-icons/fa6";
import { Outlet } from "react-router-dom";
import { Model } from "../components"
import {Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import customFetch from "../utils/customFetch";
import  { linksCoache }  from '../utils/links'
import { NavLink } from 'react-router-dom';
import { toast } from "react-toastify";
const DashboardCaoch   = () => {
  const { user,fetchUser,clearUser } = useUserContext();

  useEffect(() => {
    if (!user) {
      fetchUser(); // Fetch user data if user is null or undefined
    }
  }, [user, fetchUser]);

    const navigate = useNavigate();
  const logoutUser = async () => {
    try {
      await customFetch.get('/auth/logout')
      toast.success('logout successfully');
      clearUser()
      return navigate('/login')
    } catch (error) {
      toast.error(error?.response?.data?.msg)
      return error
    }
  }

  if (!user) {
    return <Loading3/>; // Render loading indicator while user data is being fetched
  }


  return (
    <>
    <Model/>
    <div className="select-none bg-[#0F0F14] min-h-screen ">
      <div>
        <div className="bg-[#0F0F14] 2xl:mx-auto 2xl:w-max ">
          <div className="flex  bg-[#0F0F14]   h-full ">
           <div className="bg-[#0F0F14] w-[20%]  hidden lg:block px-2 h-full">
              <div>
                <div className="flex items-center justify-center">
                <p className="text-white text-2xl flex-shrink-0 font-semibold  px-3 py-6">
                caoch’s account
                </p>
                </div>
                <div className="flex justify-between">
                  <div className="flex items-center bg-[#0F0F14]  rounded overflow-hidden">



                  </div>
                </div>
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center gap-x-2">
                    <IoIosArrowDown className="text-sm" style={{ color: "#DCDCDC" }} />
                    <p className="font-semibold text-[#DCDCDC] text-[20px] ">
                    user’s team
                    </p>
                  </div>

                </div>
              </div>
            </div>
            <div className="bg-[#15151C] lg:w-[80%] 2xl:w-[59rem]  w-full h-full">




            <div className=" md:px-4 py-4 md:py-6 ">
                <div className="flex items-center justify-between px-2 md:px-4  ">

                <SideBarCaoch/>


                  <div className="flex items-center">
                <div className="xs:px-3">
               <IoMdNotifications className='text-xl xs:text-2xl md:text-3xl text-white' />
               </div>
               <div className="dropdown dropdown-end md:pl-4">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-6 xs:w-8 md:w-10 rounded-full">
                <img alt="User Avatar" src="/src/images/dd.svg" />
              </div>
            </div>
            <ul tabIndex={0} className="menu ss menu-sm dropdown-content mt-3 z-[1] p-2  shadow bg-black rounded-box w-52">
              <li>
                <Link to='/live' className="justify-between text-[#47ebeb] py-2">
                Profile
                  <span className="badge bg-[#47ebeb] border-[#47ebeb]">New</span>
                </Link>
              </li>
              <li><Link to='/live/settings' className="text-[#47ebeb] py-2">Settings</Link></li>
              <li><Link to='/live/orders-user' className="text-[#47ebeb] py-2">Orders</Link></li>
              <li><Link onClick={logoutUser} to='/' className="text-[#47ebeb] py-2">Logout</Link></li>
            </ul>
          </div>
               </div>
                </div>

                    </div>
                    <div className="container lg:mx-auto md:px-8 shadowq w-full  ">
                  <div className=" lg:max-w-6xl mx-auto  flex justify-between py-4">

                 <div className="flex justify-between items-center w-full "> <div className="flex gap-x-4  ">
                  <h1 className=" text-white text-2xl md:text-[2rem] font-bold">Profile</h1>
                  </div>
                  <div>
                  <div className="flex">
                          <div className="w-7 h-7 md:w-8 md:h-8 bg-[#646464]  rounded-full flex justify-center items-center">
                            <div></div>{" "}
                            <FaUserPlus
                              className="w-4 h-4 md:w-4 md:h-4 "
                              style={{ color: "#fcfcfc" }}
                            />
                          </div>
                          <div className="flex ">
                            <div className=" w-7 h-7 md:w-8 md:h-8 bg-[#646464] border-[#C0C0C0] border-[1px] rounded-full flex items-center justify-center relative top-0 left-2">
                              <FaUser
                                className=" w-3 h-3 md:w-4 md:h-4 "
                                style={{ color: "#fcfcfc" }}
                              />
                            </div>
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-[#646464] flex justify-center items-center border-[#C0C0C0] border-[1px]  rounded-full relative top-0">
                              <FaUser
                                className="w-3 h-3 md:w-4 md:h-4"
                                style={{ color: "#fcfcfc" }}
                              />
                            </div>
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-[#646464] flex justify-center items-center  border-[#C0C0C0] border-[1px] rounded-full relative top-0 right-2">
                              <FaUser
                                className="w-3 h-3 md:w-4 md:h-4 "
                                style={{ color: "#fcfcfc" }}
                              />
                            </div>
                          </div>

                          <div className="flex justify-center items-center">
                            <img
                              className="h-5  md:h-6"
                              src="/src/images/Filter.svg"
                              alt=""
                            />
                          </div>
                        </div>

                  </div>
              </div>

          </div>
          <div className="py-4">
          <ul className="flex justify-between items-center w-[80%]">
          {linksCoache.map((link)=>{
      const {text,path}=link
      return(

        <NavLink  className='text-[#9D9D9D] font-semibold ' to={path} key={text} end >
        <li className={` font-semibold text-xs xs:text-base  sm:text-lg `}>
        {text}
        </li>

      </NavLink>

        )

    })}

          </ul>
          </div>
          </div>

          <Outlet/>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default DashboardCaoch;
