import { useState } from "react";
import { FaPersonArrowUpFromLine, FaUser, FaPersonArrowDownToLine } from "react-icons/fa6";
import { Link } from "react-router-dom";

const PurpleUser = ({ name, email, _id, status, onUserSelection }) => {
  const [statuss, setStatus] = useState(status);
  const [isChecked, setIsChecked] = useState(false);
  const displayId = _id ? _id.toString().slice(0, 6) : 'N/A';

  const handleCheckboxChange = (event) => {
    const isChecked = event.target.checked;
    setIsChecked(isChecked);
    onUserSelection(_id, isChecked, statuss);
  };

  const toggleStatus = () => {
    const newStatus = !statuss;
    setStatus(newStatus);
    onUserSelection(_id, isChecked, newStatus); // Pass updated status
  };

  return (
    <div className={`${statuss ? 'bg-[#1D1D27]' : 'bg-[#15151C]'} w-full flex justify-between items-center py-3 px-4 lg:px-12`}>
      <input type="checkbox" checked={isChecked} onChange={handleCheckboxChange} className="check" />
      <h2 className='text-[#DFDFDF] text-xs md:text-sm font-normal '>#{displayId}</h2>
      <div>
        <div className='h-6 w-6 rounded-full flex items-center justify-center bg-[#646464]'>
          <FaUser className="text-[#DFDFDF] text-xs md:text-sm" />
        </div>
      </div>
      <h2 className='text-[#DFDFDF] font-normal text-xs md:text-sm'>{name}</h2>
      <h2 className='text-[#DFDFDF] hidden xs:block xs:text-xs md:text-sm font-normal'>{email}</h2>
      <div className='flex items-center pr-4 gap-x-2'>
        {statuss ? <div className="bg-[#5B53FF] h-2 w-2 md:h-3 md:w-3 rounded-full"></div> : <div className="bg-[#9E1010] h-2 w-2 md:h-3 md:w-3 rounded-full"></div>}
        <h2 className="text-[#DFDFDF] text-xs md:text-sm font-semibold">{statuss ? 'active' : 'inactive'}</h2>
      </div>
      <Link onClick={toggleStatus}>
        {statuss ? <FaPersonArrowUpFromLine className="text-xl md:text-3xl text-[#DFDFDF]" /> : <FaPersonArrowDownToLine className="text-xl md:text-3xl" />}
      </Link>
    </div>
  );
};

export default PurpleUser;
