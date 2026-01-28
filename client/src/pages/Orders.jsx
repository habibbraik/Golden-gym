import { useState, useEffect } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { MdModeEdit } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { OrangeOrders } from "../components";
import customFetch from "../utils/customFetch";
import { Outlet } from "react-router-dom";
import { SidebarLive } from "../components";
import { toast } from "react-toastify";
import { useOrdersContext } from "../context/order_context";
import { Link } from "react-router-dom";
import { useGlobalContext } from "../context/global_context";
import { Loading3 } from "../components";
const Orders = () => {
  const { orders, orders_loading: loading, fetchOrders } = useOrdersContext();
  useEffect(() => {
    fetchOrders();
  }, []);
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);
  const { openModal3 } = useGlobalContext();
  const handleOrderSelection = (productId, isChecked) => {
    setSelectedOrderIds((prevState) =>
      isChecked
        ? [...prevState, productId]
        : prevState.filter((id) => id !== productId)
    );
  };
  const removeUser = async () => {
    try {
      if (selectedOrderIds.length === 0) {
        toast.error("Please select at least one product to remove.");
        return;
      }
      for (const id of selectedOrderIds) {
        await customFetch.delete(`orders/${id}`);
        toast.success("Order removed successfully");
        // setOrders((prevOrders) => prevOrders.filter(order => order._id !== id));
      }
      setSelectedOrderIds([]);
      fetchOrders()
    } catch (error) {
      toast.error(error?.response?.data?.msg || "An error occurred");
    }
  };

  if(loading){
    return <Loading3/>
  }
  return (
    <>
      <Outlet />

      <div className="2xl:container 2xl:px-0  ">
        <div className="flex bg-[#0F0F14]    relative justify-between w-full ">
          <div className="hidden lg:block">
          <SidebarLive />
          </div>
          <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full">
            <div className="px-2 md:px-3 lg:px-8 py-6">
              <div className="flex justify-between">
                <div className="flex justify-between">
                  <h1 className="font-sans text-white  text-xl xs:text-2xl md:text-[2rem] font-semibold">
                    Orders List
                  </h1>
                </div>

                <div className="flex items-center">
                  <div className="px-3">
                    <IoMdNotifications className="text-2xl md:text-3xl text-white" />
                  </div>
                  <CgProfile className="text-2xl md:text-3xl text-[#5B53FF]" />
                </div>
              </div>
            </div>
            <div className="relative">

              <div className="container  shadowq ">
            <div className=" lg:max-w-6xl mx-auto  gap-x-2 xs:gap-x-0 flex justify-between py-4">
              <div className="flex items-center bg-[#0F0F14] py-1 xs:py-2 px-3 xs:px-5 rounded-full w-[35%] xs:w-[40%] md:w-[40vh] overflow-hidden">
                <label htmlFor="id"><IoSearchSharp className="text-sm md:text-xl text-[#585858]" /></label>
                <input
                  id='id'
                  type="text"
                  placeholder="Search for name,email .."
                  className="px-2 focus:outline-none bg-[#0F0F14] font-sans w-full placeholder:text-[#585858] placeholder:xs:text-sm placeholder:text-xs   font-sans  font-[400] text-white"
                />
              </div>
              <div className="flex justify-between  whitespace-nowrap flex-grow xs:flex-grow-0 xs:gap-x-4 md:gap-x-8">
              <Link onClick={removeUser}>
                      <div className="bg-[#5B53FF] py-2 flex items-center justify-center px-3 xs:px-5 md:px-7 rounded-3xl">
                        <p className=" text-white  text-xs xs:text-sm">Delete Order</p>
                      </div>
                    </Link>
                <Link
                      to={`/dashboard/orders/${selectedOrderIds.join(",")}`}
                    >
                      {" "}
                      <button onClick={() => openModal3()}>
                        <div className="border-[1px] py-2 border-[#5B53FF] whitespace-nowrap  flex items-center justify-center px-3 xs:px-4 rounded-3xl">
                          <p className=" text-[#5B53FF] text-xs xs:text-sm">Edit Order</p>

                        </div>
                      </button>
                    </Link>

                <div className=' justify-center hidden xs:flex items-center'>
                  <img className="   xs:h-5 md:h-6" src="/src/images/Filter.svg" alt="Filter" />
                </div>
              </div>
            </div>
          </div>
            </div>
            <div className=" min-h-[72.2vh]">
              <div className=" flex flex-col content-center  justify-center  items-center">
                <div className="colorr w-full justify-between  flex  items-center py-3 px-4 md:px-12 md:pr-9 ">
                  <div className="md:w-[calc(100%/9)]">
                    <h2 className="font-semibold text-white text-xs sm:text-sm">ID</h2>
                  </div>
                  <div className="md:w-[calc(100%/7)]">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm font-semibold">
                      Order ID
                    </h2>
                  </div>
                  <div className="md:w-[calc(100%/7)]">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm font-semibold">
                      Customer
                    </h2>
                  </div>
                  <div className="md:w-[calc(100%/6)]  justify-end hidden md:flex px-4">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm  font-semibold">
                      Date
                    </h2>
                  </div>
                  <div className="md:w-[calc(100%/4)] flex justify-center">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm   font-semibold">
                      Total
                    </h2>
                  </div>
                  <div className="md:w-[calc(100%/7)] flex justify-center">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm font-semibold">
                      Status
                    </h2>
                  </div>
                  <div className="md:w-[calc(100%/7)] flex justify-end">
                    {" "}
                    <h2 className="text-white text-xs sm:text-sm font-semibold ">
                      Receipt
                    </h2>
                  </div>
                </div>
                {orders.map((order) => {
                  return (
                    <OrangeOrders
                      key={order._id}
                      onOrderSelection={handleOrderSelection}
                      {...order}
                    />
                  );
                })}

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Orders;