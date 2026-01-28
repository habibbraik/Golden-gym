import { FaUser } from "react-icons/fa6";
const RedStats = () => {
  return (
    <div className=" bg-[#1D1D27] w-full flex justify-between items-center py-3 px-12">
    <input type="checkbox" className="check"  />
    <h2 className='text-white text-[14px]  font-medium'>#3142</h2>
        <div className='h-[25px] w-[25px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div>
        <h2 className='text-white text-[14px]  font-medium'>Username</h2>
        <h2 className='text-white text-[14px]  font-medium'>Username@gmail.com</h2>
        <h2 className='text-white text-[14px]  font-medium'>BB</h2>
        <div className='flex items-center gap-x-2'><div className=" bg-[#9E1010] h-[10px] w-[10px] rounded-full"></div><h2 className="text-white text-[14px]  font-semibold">unactive</h2></div>
        </div> 
  )
}

export default RedStats
