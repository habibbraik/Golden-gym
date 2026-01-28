import { useState } from 'react';
import { useLiveContext } from '../pages/Live';
import customFetch from '../utils/customFetch';
import { toast } from 'react-toastify';
import Order from '../components/Order';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
const Cancelled = () => {
  const [showOrder, setShowOrder] = useState({});
  const{orders}=useLiveContext();

  // Function to toggle the display of order details
  const toggleOrder = (orderId) => {
      setShowOrder(prevState => ({
          ...prevState,
          [orderId]: !prevState[orderId]
      }));
  };
  const deleteOrders = async () => {
    try {
        await customFetch.delete(`/orders`);
        toast.success('Order removed successfully');
        return null;
    } catch (error) {
        toast.error(error?.response?.data?.msg || 'An error occurred');
    }
};
  const processingOrders = orders.filter(order => order.status === 'Cancelled');
  return (
    <div>
        <div className='bg-[#15151C] min-h-[54vh] md:min-h-[44vh]'>
            {processingOrders.length === 0 ? (
                <h2 className='text-[#5B53FF] font-semibold text-base    md:text-3xl py-4'>there are no orders cancelled</h2>
            ) : (
                processingOrders.map((order) => (
                    <div
                    key={order._id}
                    className="border-[#FFFFFF] border-t-[1px] py-4 border-b-[1px]"
                  >
                    <div className="flex  justify-between py-6 w-full">
                      <div className="text-[#DFDFDF] font-semibold text-sm w-[calc(100%/5)]">
                        order
                      </div>
                      <div className="text-[#DFDFDF] font-semibold text-sm w-[calc(100%/5)] ">
                        amount
                      </div>
                      <div className="text-[#DFDFDF] font-semibold text-sm w-[calc(100%/4)] px-4">
                        date
                      </div>
                      <div className="text-[#DFDFDF] font-semibold text-sm w-[calc(100%/3)] px-4">
                        Total
                      </div>
                      <div className="text-[#DFDFDF] font-semibold text-sm w-[calc(100%/4)] ">
                        address
                      </div>
                    </div>
                    <ul className="flex  items-center justify-between py-6 w-full">
                      <li className="text-[#DFDFDF] font-semibold text-xs md:text-sm">
                        #{order._id.slice(0, 6)}
                      </li>
                      <li className="text-[#DFDFDF] font-semibold text-xs md:text-sm">
                        {order.totalAmount}
                      </li>
                      <li className="text-[#DFDFDF] font-semibold text-xs md:text-sm">
                        {" "}
                        {dayjs(order.createdAt).format("DD MMMM YYYY")}
                      </li>
                      <li className="text-[#DFDFDF] font-semibold text-xs md:text-sm">
                        {order.total} DA
                      </li>
                      <li className="text-[#DFDFDF] font-semibold  text-xs md:text-sm">
                        <span className="hidden">{order.address},</span>{" "}
                        {dayjs(order.createdAt).format("MM")} {order.city}
                      </li>
                      <li>
                        <button
                          className="flex items-center justify-between w-full"
                          onClick={() => toggleOrder(order._id)}
                        >
                          {showOrder[order._id] ? (
                            <p className="text-[#5B53FF] text-xl  md:text-3xl">-</p>
                          ) : (
                            <p className="text-[#5B53FF] text-xl md:text-3xl font-semibold">
                              +
                            </p>
                          )}
                        </button>
                      </li>
                    </ul>

                    {showOrder[order._id] && <Order key={order._id} {...order} />}
                  </div>
                ))
            )}
        </div>
        <div className='py-8 flex justify-end items-center'>
            <Link onClick={deleteOrders}><h2 className='text-[#5B53FF] text-md font-semibold'>Clear Orders</h2></Link>
        </div>
    </div>
);
}


export default Cancelled
