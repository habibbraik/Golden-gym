import { useParams } from 'react-router-dom';
import { useGlobalContext } from '../context/global_context';
import { IoMdCloseCircleOutline } from "react-icons/io";
import { useOrdersContext } from '../context/order_context';
import { FormRowSelect } from '../components';
import customFetch from '../utils/customFetch';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { useCartContext } from '../context/cart_context';

const Model3 = () => {
  const { orders,fetchOrders } = useOrdersContext();
  const {cart:items}=useCartContext()
  const { isModal3Open, closeModal3 } = useGlobalContext();
  let { id } = useParams();
  const [newStatus, setNewStatus] = useState('');

  const order = orders.find((order) => order._id === id);

  if (!order) {
    return <div className='text-white'>Order not found</div>;
  }

  const displayId = order._id ? order._id.toString().slice(0, 6) : 'N/A';

  const handleStatusChange = (e) => {
    setNewStatus(e.target.value);

  };

  const editStatus = async () => {

    try {
      await customFetch.patch(`/orders/${id}`, { status: newStatus ,items});
      toast.success('Order status updated successfully');
      fetchOrders()
    closeModal3()
    } catch (error) {
      toast.error(error?.response?.data?.msg || 'Error updating status');
    }
  };

  return (
    <div key={id} className={isModal3Open ? 'modal-overlay show-modal ' : 'modal-overlay'}>
      <div className=' modal-container select-none'>
        <div>
          <button className='close-modal-btn' onClick={closeModal3}>
            <IoMdCloseCircleOutline className='text-[#9D9D9D] text-2xl' />
          </button>
          <div className="container mx-auto px-8 py-4">
            <div className='flex justify-between border-b-[1px] border-[#9D9D9D]'>
              <div>
                <h2 className='text-white font-semibold text-sm md:text-lg'>Order receipt</h2>
                <p className='text-white text-xs py-4'>order #{displayId}</p>
              </div>
            </div>
            <div className='flex justify-between items-center'>
              <ul className='p-4 flex flex-col gap-y-4'>
                <li><h1 className='text-xs font-semibold text-white'>Customer username</h1></li>
                <li><h1 className='text-xs font-semibold text-white'>Customer ID</h1></li>
                <li><h1 className='text-xs font-semibold text-white'>shipping address</h1></li>
                <li><h1 className='text-xs font-semibold text-white'>Email</h1></li>
                <li><h1 className='text-xs font-semibold text-white'>Phone number</h1></li>
                <li><h1 className='text-xs font-semibold text-white'>payment method</h1></li>
              </ul>
              <ul className='p-4 flex flex-col gap-y-4'>
                <li><h3 className='text-[#9D9D9D] text-xs'>{order.firstName}</h3></li>
                <li><h3 className='text-[#9D9D9D] text-xs'>#{displayId}</h3></li>
                <li><h3 className='text-[#9D9D9D] text-xs'>{order.city},{order.wilaya},{order.address}</h3></li>
                <li><h3 className='text-[#9D9D9D] text-xs'>{order?.user?.email}</h3></li>
                <li><h3 className='text-[#9D9D9D] text-xs'>{order.phoneNumber}</h3></li>
                <li><h3 className='text-[#9D9D9D] text-xs'>{order.paymentMethod}</h3></li>
              </ul>
            </div>
            <div className='flex justify-between py-2 border-b-[1px] pr-24 border-[#9D9D9D]'>
              <h1 className='text-[#6FC6D3] text-sm font-semibold'>Product</h1>
              <h1 className='text-[#6FC6D3] text-sm font-semibold'>quantity</h1>
              <h1 className='text-[#6FC6D3] text-sm font-semibold'>price</h1>
            </div>
            <div className='max-h-16 overflow-y-scroll scroll-box'>
            {order.orderItems.map((singleOrderItem, index) => (
              <div  key={index} className='flex justify-between items-center pr-20  py-2'>
                <h2 className='text-[#FFFFFF] text-xs font-semibold'>{singleOrderItem.name}</h2>
                <p className='text-[#FFFFFF] text-xs font-semibold'>{singleOrderItem.amount}</p>
                <h4 className='text-[#FFFFFF] text-xs font-semibold'>{singleOrderItem.price} Da</h4>
              </div>
            ))}
            </div>

            <div className='flex justify-end items-center py-2 pr-20  gap-x-8'>
              <h2 className='text-[#FFFFFF] text-xs'>TOTAL:</h2>
              <p className='text-[#FFFFFF] text-xs font-semibold'>{order.total} Da</p>
            </div>
          </div>

          <div className='flex flex-col md:flex-row justify-between px-8 py-4 gap-x-4'>
            <div className='flex gap-x-8'>
              <h2 className='text-white  text-xs md:text-sm flex shrink-0 items-center'>Change status:</h2>
              <FormRowSelect
                id='id'
                list={['Processing', 'Cancelled', 'Completed']}
                type="select"
                name='category'
                onChange={handleStatusChange}
                defaultValue={order.status}
                className={`${order.status === 'Processing' ? 'bg-[#AD9458]' : order.status === 'Completed' ? 'bg-[#5B53FF]' : order.status === 'Cancelled' ? 'bg-[#B74C4C]' : ''} text-white tracking-wider py-3 md:py-3 w-fit outline-none flex items-center justify-center border-transparent px-3 md:px-4 rounded-lg font-semibold text-xs md:text-sm  `}
              />
            </div>
            <div className='flex'>
              <div onClick={editStatus} className='py-2 px-6   md:px-8 rounded-lg cursor-pointer grid place-items-center bg-[#5B53FF]'>
                <h1 className='text-white font-semibold text-sm'>EDIT</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Model3;
