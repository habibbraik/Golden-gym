/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState, createContext, useContext } from 'react';
import { Outlet, redirect } from 'react-router-dom';
import { SidebarLiveUser } from '../components';
import customFetch from '../utils/customFetch';
import { toast } from 'react-toastify';
import { useUserContext } from '../context/userContext';
const LiveContext = createContext();

const Live = () => {
  const [orders, setOrders] = useState([]);
  const {user}=useUserContext()
  const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
      try {
        const response = await customFetch.get('orders/showAllMyOrders');
        const { data } = response;
        const { orders } = data;
        setOrders(orders);
      } catch (error) {
        toast.error(error?.response?.data?.msg || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };


  return (
    <LiveContext.Provider value={{ orders,fetchOrders,loading }}>
      <div className='select-none   bg-[#0F0F14] h-full min-h-screen'>
        <div>
          <div className=" 2xl:container">
            <div className="flex bg-[#0F0F14] h-full ">
              <div className="bg-[#0F0F14] w-[20%] h-full hidden md:block">
                <SidebarLiveUser />
              </div>
              <div className='w-full md:w-[80%]'>

                  <Outlet />

              </div>
            </div>
          </div>
        </div>
      </div>
    </LiveContext.Provider>
  );
};

export default Live;
export const useLiveContext = () => useContext(LiveContext);
