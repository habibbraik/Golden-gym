import { MdVisibility } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { useGlobalContext } from '../context/global_context'
const PurpleOrders = () => {
  const{openModal3}=useGlobalContext()
  return (
    <div className=" w-full flex justify-between items-center py-3 px-4 md:px-12 ">
    <input type="checkbox" className="check"  />
    <h2 className='text-[#DFDFDF] text-xs sm:text-sm  font-medium  '>#3142</h2>
  <div  className="flex items-center">  <div className='h-[25px] w-[25px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-[#DFDFDF] text-sm" /></div> <h2 className='px-4 text-[#DFDFDF] text-xs sm:text-sm  '>Username</h2></div>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm  '>Jan 13th 2014</h2>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm   '>3.700 DA</h2>
        <div className='flex items-center pr-4 gap-x-2'><h2 className="text-white btn  outline-none border-transparent px-4 rounded-lg   text-sm bg-[#5B53FF] text-[14px] font-semibold">Completed</h2></div>
        <button onClick={()=>openModal3()}><MdVisibility className="text-[#CCCCCC] text-2xl" /></button></div>


  )
}

export default PurpleOrders
