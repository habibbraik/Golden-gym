import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MdVisibility } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { useGlobalContext } from '../context/global_context';
import dayjs from 'dayjs';

const OrangeOrders = ({ _id, firstName, total, status, createdAt, onOrderSelection }) => {
  const [isChecked, setIsChecked] = useState(false);
  const { openModal3 } = useGlobalContext();

  // Ensure _id is defined or use a fallback
  const displayId = _id ? _id.toString().slice(0, 6) : 'N/A';

  const handleCheckboxChange = (event) => {
    const isChecked = event.target.checked;
    setIsChecked(isChecked);
    onOrderSelection(_id, isChecked);
  };

  return (
    <>
      <div className={`w-full flex justify-between items-center ${status === 'Cancelled' ? 'bg-[#1D1D27]' : ''} py-3 px-4 md:px-12`}>
        <input type="checkbox" checked={isChecked} onChange={handleCheckboxChange} className="check" />
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm font-medium'>#{displayId}</h2>
        <div className="flex items-center">
          <div className='h-[25px] w-[25px] hidden md:flex rounded-full items-center justify-center bg-[#646464]'>
            <FaUser className="text-white text-xs sm:text-sm" />
          </div>
          <h2 className='px-4 text-[#DFDFDF] text-xs sm:text-sm'>{firstName}</h2>
        </div>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm hidden md:block'>{dayjs(createdAt).format('YYYY-MM-DD')}</h2>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm'>{total} DA</h2>
        <div className='flex items-center pr-4 gap-x-2'>
          <h2 className={`text-white py-2 md:py-3 outline-none border-transparent px-3 md:px-4 rounded-lg font-semibold text-xs sm:text-sm ${status === 'Processing' ? 'bg-[#AD9458]' : status === 'Completed' ? 'bg-[#5B53FF]' : status === 'Cancelled' ? 'bg-[#B74C4C]' : ''}`}>
            {status}
          </h2>
        </div>
        <Link to={`/dashboard/orders/${_id}`}>
          <button onClick={() => openModal3()}>
            <MdVisibility className="text-[#CCCCCC] text-base md:text-2xl" />
          </button>
        </Link>
      </div>
    </>
  );
};

export default OrangeOrders;
