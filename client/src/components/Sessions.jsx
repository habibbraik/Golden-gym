import { useState } from "react";
import { AiFillSchedule } from "react-icons/ai";
const Sessions = () => {
  const [isActive, setIsActive]=useState(true)
  const handleCheckboxChange = (event) => {
    setIsActive(event.target.checked);
  };
  <input type="checkbox"   checked={isActive} onChange={handleCheckboxChange} className={`toggle ${isActive ? 'bg-[#5B53FF] hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  return (
    <div className="flex w-full justify-between items-center bg-[#0F0F14] rounded-full px-4 md:px-6  py-1 md:py-2 ">
     <AiFillSchedule className="text-xl md:text-2xl text-[#C0C0C0] " />
      <h1 className="text-white hidden xs:block text-xs md:text-sm font-semibold">feb 12th,2023   17:00 pm</h1>
      <h1 className="text-white text-xs md:text-sm font-semibold ">one time</h1>
      <div className="flex items-center gap-x-8">
      {isActive?(<h1 className="text-[#5B53FF]  text-xs md:text-sm font-semibold">Active</h1>):(
      <h1 className="text-[#9E1010]  text-xs md:text-sm font-semibold">unactive</h1>)}
      <label className="label cursor-pointer ">
  <input type="checkbox"   checked={isActive} onChange={handleCheckboxChange} className={`toggle ${isActive ? 'bg-[#5B53FF] toggle-sm md:toggle-md hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  </label>
      </div>
    </div>
  );
};

export default Sessions;
