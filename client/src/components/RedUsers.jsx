import { FaPersonArrowDownToLine } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";
const redUsers = () => {
  return (
    <div className=" bg-[#1D1D27] w-full flex justify-between items-center py-3 px-12">
    <h2 className='text-[#DFDFDF] text-[14px] font-normal'>#3142</h2>
        <div className='h-[25px] w-[25px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-[#DFDFDF] text-sm" /></div>
        <h2 className='text-[#DFDFDF] text-[14px]  font-normal'>Username</h2>
        <h2 className='text-[#DFDFDF] text-[14px]  font-normal'>Username@gmail.com</h2>
        <div className='flex items-center gap-x-2'><div className=" bg-[#9E1010] h-[10px] w-[10px] rounded-full"></div><h2 className="text-[#DFDFDF] text-[14px]  font-semibold">unactive</h2></div>
        <h2 className='text-[#DFDFDF] text-[14px] font-normal'><FaPersonArrowDownToLine className="text-3xl" /></h2>
        </div> 
  )
}

export default redUsers
