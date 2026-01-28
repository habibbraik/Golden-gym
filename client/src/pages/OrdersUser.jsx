import { Menu } from "../components";
import { Outlet } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { GoListOrdered } from "react-icons/go";
import { useLiveContext } from "../pages/Live";
import { Profile } from "../components";

const OrdersUser = () => {
  const { orders } = useLiveContext();
  const processingCount = orders.filter(
    (order) => order.status === "Processing"
  ).length;
  const completedCount = orders.filter(
    (order) => order.status === "Completed"
  ).length;
  const cancelledCount = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  return (
    <div className="bg-[#15151C] h-full min-h-screen  ">
      <Menu
        title="My Orders"
        profile={<Profile />}
        icon={<GoListOrdered className="text-white text-xl md:text-3xl" />}
      />
      <div className="container py-8">
        <div className=" lg:max-w-6xl w gap-x-12 flex justify-between py-4">
          <ul className="flex md:w-[60%] lg:w-[50%] justify-between md:py-6 w-full">
            <NavLink to="." end className={({ isActive }) => isActive ? "text-[#9D9D9D] active font-semibold text-xs xs:text-sm" : "text-[#9D9D9D] font-semibold text-xs xs:text-sm"}>
              <li>
                shipped({orders.length})
              </li>
            </NavLink>
            <NavLink to="/live/orders-user/processing" className={({ isActive }) => isActive ? "text-[#9D9D9D] active font-semibold text-xs xs:text-sm" : "text-[#9D9D9D] font-semibold text-xs xs:text-sm"}>
              <li>
                processing({processingCount})
              </li>
            </NavLink>
            <NavLink to="/live/orders-user/completed" className={({ isActive }) => isActive ? "text-[#9D9D9D] active font-semibold text-xs xs:text-sm" : "text-[#9D9D9D] font-semibold text-xs xs:text-sm"}>
              <li>
                completed({completedCount})
              </li>
            </NavLink>
            <NavLink to="/live/orders-user/cancelled" className={({ isActive }) => isActive ? "text-[#9D9D9D] active font-semibold text-xs xs:text-sm" : "text-[#9D9D9D] font-semibold text-xs xs:text-sm"}>
              <li>
                cancelled({cancelledCount})
              </li>
            </NavLink>
          </ul>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default OrdersUser;
