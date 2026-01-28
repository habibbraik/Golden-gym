import { FaUser } from "react-icons/fa6";
import { useState } from "react";
const PurpleSubscribers = ({onUserSelection,email,_id,name,teamPlan}) => {
  const [isChecked, setIsChecked] = useState(false);
  const displayId = _id ? _id.toString().slice(0, 6) : 'N/A';
  const handleCheckboxChange = (event) => {
    const isChecked = event.target.checked;
    setIsChecked(isChecked);
      onUserSelection(_id, isChecked)

  };

  return (
    <div key={_id} className={` ${teamPlan==='Kickboxing' ? 'bg-[#1D1D27]':'bg-[#15151C]'} w-full flex justify-between items-center py-3 px-4 lg:px-12`}>
    <input type="checkbox" checked={isChecked} onChange={handleCheckboxChange} className="check"  />
    <h2 className='text-[#DFDFDF] text-xs  sm:text-sm    '>#{displayId}</h2>
  <div >
  <div className='h-6 w-6  rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-[#DFDFDF] text-xs md:text-sm" /></div>
      </div>
        <h2 className='text-[#DFDFDF] text-xs  sm:text-sm  '>{name}</h2>
        <h2 className='text-[#DFDFDF] hidden sm:block text-xs  sm:text-sm  '>{email}</h2>
        <h2 className='text-[#DFDFDF] text-xs  sm:text-sm '>{teamPlan}</h2>
        <div className='flex items-center pr-4 gap-x-2'><div className=" bg-[#5B53FF] h-2 w-2 md:h-3 md:w-3   rounded-full"></div><h2 className="text-[#DFDFDF] text-xs md:text-sm   font-semibold">active</h2></div>
        </div>
  )
}

export default PurpleSubscribers
