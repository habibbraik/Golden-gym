import { useState, useEffect } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { MdModeEdit } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { PurpleUsers, RedUsers } from "../components";
import { SidebarLive } from "../components";
import { useUserContext } from "../context/userContext";
import customFetch from "../utils/customFetch";
import { Loading3 } from "../components";
import { toast } from "react-toastify";

const UsersList = () => {
  const { users, fetchUsers,loading } = useUserContext();
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);
if(loading){
  return <Loading3/>
}
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [statuss, setStatuss] = useState(null);
  const handleUserSelection = (productId, isChecked, statuss) => {
    setSelectedUserIds((prevState) =>
      isChecked
        ? [...prevState, productId]
        : prevState.filter((id) => id !== productId)
    );

      setStatuss(statuss);
      console.log(statuss)
  };
  const updateUser = async () => {

    try {
      if (selectedUserIds.length === 0) {
        toast.error("Please select at least one product to remove.");
        return;
      }

      for (const id of selectedUserIds) {
        const response = await customFetch.patch(`users/${id}`, {
          status: statuss,
        });
        const { data } = response;
        const { user } = data;
        toast.success(`updated role to ${user.role} successfully`);
      }
      setSelectedUserIds([]);
      fetchUsers()
    } catch (error) {
      toast.error(error?.response?.data?.msg || "An error occurred");
    }
  };
  const removeUser = async () => {
    try {
      if (selectedUserIds.length === 0) {
        toast.error("Please select at least one product to remove.");
        return;
      }

      for (const id of selectedUserIds) {
        await customFetch.delete(`users/${id}`);
      }
      toast.success("User removed successfully");
      setSelectedUserIds([]);
      window.location.reload();
    } catch (error) {
      toast.error(error?.response?.data?.msg || "An error occurred");
    }
  };
  if (!users) {
    return <Loading3 />;
  }

  return (
   <div className="2xl:container 2xl:px-0 ">
    <div className="flex bg-[#0F0F14]    relative justify-between w-full">
      <div className="hidden lg:block w-[20%]">
        <SidebarLive />
      </div>
      <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full">
        <div className=" py-4  px-4 lg:px-8  md:py-6">
          <div className="flex justify-between">
            <div className="flex justify-between">
              <h1 className="text-white text-2xl md:text-[2rem] font-semibold">
                Users List
              </h1>
            </div>
            <div className="flex">
              <div className="px-3">
                <IoMdNotifications className="text-2xl md:text-3xl text-white" />
              </div>
              <CgProfile className="text-2xl md:text-3xl text-[#5B53FF]" />
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="  shadowq ">
            <div className=" lg:max-w-6xl mx-auto  gap-x-2 xs:gap-x-2 sm:gap-x-0 flex justify-between py-4 px-4 md:px-8">
              <div className="flex items-center flex-shrink-0 bg-[#0F0F14] py-1 xs:py-2 px-3 xs:px-5 rounded-full w-[35%] xs:w-[40%] md:w-[40vh] overflow-hidden">
                <label htmlFor="id">
                  <IoSearchSharp className="text-sm md:text-xl text-[#585858]" />
                </label>
                <input
                  id="id"
                  type="text"
                  placeholder="Search for name,email .."
                  className="px-2 focus:outline-none bg-[#0F0F14] font-sans w-full placeholder:text-[#585858] placeholder:xs:text-sm placeholder:text-xs   font-sans  font-[400] text-white"
                />
              </div>
              <div className="flex justify-between flex-shrink-0  flex-grow xs:flex-grow-0 xs:gap-x-4 md:gap-x-8">
                <div className="bg-[#5B53FF] flex flex-shrink-0 items-center justify-center py-1 px-4 xs:py-2 xs:px-7 rounded-3xl">
                  <button
                    onClick={updateUser}
                    className="text-white text-xs md:text-sm"
                  >
                    Edit User
                  </button>
                </div>
                <button onClick={removeUser}>
                  {" "}
                  <div className="border-[1px] px-3 py-1 h-full xs:py-2 border-[#5B53FF] flex items-center justify-center xs:px-4 rounded-3xl">
                    <p className="text-[#5B53FF] text-xs md:text-sm">
                      Remove User
                    </p>
                  </div>
                </button>
                <div className="flex justify-center items-center">
                  <MdModeEdit className="text-xl md:text-2xl text-white" />
                </div>
                <div className=" justify-center hidden sm:flex items-center">
                  <img
                    className="   xs:h-5 md:h-6"
                    src="/src/images/Filter.svg"
                    alt="Filter"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex flex-col content-center justify-center items-center">
            <div className="colorr w-full justify-between flex items-center py-3 px-4 lg:px-12">
              <div className="w-[calc(100%/7)]">
                <h2 className="text-white text-xs xs:text-sm font-semibold">
                  ID
                </h2>
              </div>
              <div className="w-[calc(100%/7)]">
                <h2 className="text-white text-xs xs:text-sm font-semibold">
                  Profile
                </h2>
              </div>
              <div className="w-[calc(100%/6)]">
                <h2 className="text-white text-xs md:text-sm font-semibold">
                  Username
                </h2>
              </div>
              <div className="w-[calc(100%/4)] pr-6 flex justify-center hidden xs:flex">
                <h2 className="text-white  xs:text-xs md:text-sm font-semibold">
                  Email
                </h2>
              </div>
              <div className="w-[calc(100%/7)] flex justify-center">
                <h2 className="text-white text-xs md:text-sm font-semibold">
                  Status
                </h2>
              </div>
              <div className="w-[calc(100%/7)] flex justify-end">
                <h2 className="text-white text-xs md:text-sm font-semibold">
                  Type
                </h2>
              </div>
            </div>
            {users.map((user) => {
              return (
                <PurpleUsers
                  key={user._id}
                  onUserSelection={handleUserSelection}
                  {...user}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default UsersList;
