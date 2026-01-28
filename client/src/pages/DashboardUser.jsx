/* eslint-disable react/no-unescaped-entities */
import { useUserContext } from "../context/userContext";
import { Loading3, SideBarCaoch } from "../components";
import { IoIosArrowDown } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
import { FaUserPlus } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";
import { Outlet } from "react-router-dom";
import { Model } from "../components";
import { Link } from "react-router-dom";
import { linksUser } from "../utils/links";
import { NavLink } from "react-router-dom";
import { Profile } from "../components";
import { useEffect } from "react";

const DashboardUser = () => {
  const { user,fetchUser } = useUserContext();
  useEffect(() => {
    if (!user) {
      fetchUser(); // Fetch user data if user is null or undefined
    }
  }, [user, fetchUser]);

  if (!user) {
    return <Loading3/>; // Render loading indicator while user data is being fetched
  }


  return (
    <>
      <Model />
      <div className="select-none bg-[#0F0F14] min-h-screen ">
        <div className="bg-[#15151C] 2xl:mx-auto 2xl:w-max  ">
          <div className="bg-[#0F0F14]    ">
            <div className="flex  bg-[#0F0F14]">
              <div className="bg-[#0F0F14] hidden lg:block w-[20%] 2xl:w-fit  px-2 h-full">
                <div className="">
                  <div className="flex flex-shrink-0 items-center justify-center">
                    <p className="text-white text-[22px] flex flex-shrink-0  font-semibold  px-3 py-6">
                      {user.name} account
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center bg-[#0F0F14]  rounded overflow-hidden"></div>
                  </div>
                  <div className="flex justify-center items-center py-12">
                    <div className="flex items-center gap-x-2">
                      <IoIosArrowDown
                        className="text-sm"
                        style={{ color: "#DCDCDC" }}
                      />
                      <p className="font-semibold text-[#DCDCDC] text-[20px] ">
                        {user.name} team
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#15151C] w-full lg:w-[80%] 2xl:w-[59rem] h-full">
                <div className="  py-6 ">
                  <div className="flex justify-between md:px-8 lg:px-8  ">
                    <SideBarCaoch />

                    <div className="flex items-center">
                      <div className="">
                        <IoMdNotifications className="text-2xl md:text-3xl text-white" />
                      </div>
                      <Profile />
                    </div>
                  </div>
                </div>
                <div className="container   shadowq lg:px-0 ">
                  <div className="max-w-full  lg:max-w-6xl md:px-8 py- flex justify-between py-4">
                    <div className="flex justify-between items-center w-full">
                      {" "}
                      <div className="flex gap-x-4  ">
                        <h1 className=" text-white text-2xl md:text-[2rem] font-bold">
                          Profile
                        </h1>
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
                  <div className="py-4 bg-[#15151C] md:px-8 ">
                    <ul className="flex justify-between items-center w-full xs:w-[80%] bg-[#15151C] ">
                      {linksUser.map((link) => {
                        const { text, path } = link;
                        return (
                          <NavLink
                            className="text-[#9D9D9D] font-semibold text-xs md:text-lg"
                            to={path}
                            key={text}
                            end
                          >
                            <li
                              className={` font-semibold text-sm md:text-lg `}
                            >
                              {text}
                            </li>
                          </NavLink>
                        );
                      })}

                      <Link to="/subscribe">
                        {" "}
                        <li className="flex px-3 md:px-4 py-1 rounded-xl items-center bg-gradient-to-r from-[#5B53FF] to-[#6FC6D3]">
                          <div>
                            <h2 className="text-white text-[0.5rem] xs:text-xs md:text-sm font-semibold">
                              SUBSCRIBE
                            </h2>
                            <h2 className="text-[#363636]  text-[0.5rem] font-semibold xs:text-xs">
                              For Live Sessions
                            </h2>
                          </div>
                          <img
                            className="h-4 md:h-auto"
                            src="/src/images/Guarantee.svg"
                            alt=""
                          />
                        </li>
                      </Link>
                    </ul>
                  </div>
                </div>

                <Outlet context={{ user }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardUser;
