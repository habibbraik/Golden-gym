import { useState } from "react";
import { IoSettings } from "react-icons/io5";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { Menu } from "../components";
import dayjs from "dayjs";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Profile } from "../components";
import { useOrdersContext } from "../context/order_context";
const Settings = () => {
  const [isActive, setIsActive] = useState(true);
  const handleCheckboxChange = (event) => {
    setIsActive(event.target.checked);
  };

  const navigate = useNavigate();
  const { orders } = useOrdersContext();

  const lastOrder = orders[orders.length - 1];
  const lastAddress = lastOrder ? lastOrder.address : "No address available";
  const lastDate = lastOrder ? lastOrder.createdAt : "";
  const lastCity = lastOrder ? lastOrder.city : "";
  const formattedDate = lastDate ? dayjs(lastDate).format("MM") : "";

  const deleteUser = async () => {
    try {
      await customFetch.delete("/users/deleteUser");
      toast.success("Account removed successfully");
      return navigate("/register");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };
  return (
    <div>
      <div className="bg-[#15151C] h-screen">
        <Menu
          title="General settings"
          profile={<Profile />}
          icon={<IoSettings className="text-white text-xl  md:text-3xl" />}
        />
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
              <h1 className="text-white text-sm md:text-base font-semibold">
                Shipping address
              </h1>
              <div className="flex items-center justify-between md:gap-x-2">
                <MdEdit className="text-xl md:text-2xl text-[#9D9D9D]" />
                <h2 className="text-[#9D9D9D] text-sm md:text-lg font-semibold">
                  {lastAddress}, {formattedDate} {lastCity}
                </h2>
              </div>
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
  );
};

export default Settings;
