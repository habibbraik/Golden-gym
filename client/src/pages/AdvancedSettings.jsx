import { SidebarLive } from "../components";
import { useState } from "react";
import { IoSettings } from "react-icons/io5";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Menu } from '../components';
import { CgProfile } from "react-icons/cg";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const AdvancedSettings = () => {
  const [isActive, setIsActive]=useState(true)
  const handleCheckboxChange = (event) => {
    setIsActive(event.target.checked);
  };

  const navigate = useNavigate();
  const deleteUser = async () => {
    try {
      await customFetch.delete('/users/deleteUser')
      toast.success('Account removed successfully');
      return  navigate('/register')
    } catch (error) {
      toast.error(error?.response?.data?.msg)
      return error
    }
  }
  return (

    <div className="2xl:container 2xl:px-0     ">
    <div className="flex bg-[#0F0F14]    relative justify-between w-full">

<div className="hidden lg:block">
      <SidebarLive/>
      </div>
      <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full">
      <div className="bg-[#15151C] h-screen">
        <Menu title='Advanced Settings' profile={ <CgProfile className="text-2xl md:text-3xl ml-2 text-[#5B53FF]" />} icon={<IoSettings className="text-white text-2xl md:text-3xl" />} />
        <div className="container   md:py-8 ">
          <div className="sm:max-w-xl lg:max-w-6xl  gap-x-12 px-2 lg:px-2 flex justify-between py-4"></div>
          <div>
            <div className="flex items-center justify-between py-4">
              <h1 className="text-white text-sm md:text-base font-semibold">
                Notifications
              </h1>
              <div>
                <label className="label cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={handleCheckboxChange}
                    className={`toggle  ${
                      isActive
                        ? "bg-[#5B53FF] hover:bg-[#5B53FF]"
                        : "bg-[#15151C] hover:bg-[#15151C] "
                    }`}
                  />
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between py-4">
              <h1 className="text-white text-sm md:text-base font-semibold">Link social media</h1>
              <div className="flex items-center gap-x-4">
                <div className="p-2 bg-[#5B53FF] rounded-full">
                  <FaInstagram className="text-black text-sm md:text-lg" />
                </div>
                <div className="p-2 bg-[#5B53FF] rounded-lg">
                  <FaFacebookF className="text-black text-sm md:text-lg" />
                </div>
                <div className="p-2 bg-[#5B53FF] rounded-lg">
                  <FaLinkedinIn className="text-black text-sm  md:text-lg" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between py-4">


            </div>
            <div className="flex items-center justify-between py-4">
              <h1 className="text-white text-sm md:text-base font-semibold">
                Delete account
              </h1>
              <button
                onClick={deleteUser}
                className="focus:outline-none tracking-wider py-2 md:py-3 px-4 rounded-lg flex items-center justify-between bg-[#5B53FF]"
              >
                <h1 className="text-white text-xs md:text-sm font-bold">Delete account</h1>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
      </div></div>

  )
}

export default AdvancedSettings
