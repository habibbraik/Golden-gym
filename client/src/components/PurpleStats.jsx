import { FaUser } from "react-icons/fa6";
const PurpleStats = () => {
  return (
    <div className=" w-full flex justify-between items-center py-3 px-12">
    <input type="checkbox" className="check"  />
    <h2 className='text-white text-[14px] font-sans font-medium  '>#3142</h2>
  <div >  <div className='h-[25px] w-[25px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div></div>
        <h2 className='text-white text-[14px] font-sans font-medium '>Username</h2>
        <h2 className='text-white text-[14px] font-sans font-medium '>Username@gmail.com</h2>
        <h2 className='text-white text-[14px] font-sans font-medium'>BB</h2>
        <div className='flex items-center pr-4 gap-x-2'><div className=" bg-[#5B53FF] h-[10px] w-[10px]  rounded-full"></div><h2 className="text-white text-[14px] font-sans font-semibold">active</h2></div>
        </div> 
  )
}

export default PurpleStats
