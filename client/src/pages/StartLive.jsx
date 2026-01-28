import { HiSignal } from "react-icons/hi2";
import { IoAddCircleOutline } from "react-icons/io5";
import { useGlobalContext } from "../context/global_context";
const StartLive = () => {
    const{openModal}=useGlobalContext()
  return (
    <>
    <div className="container mx-auto p-4 md:p-8  h-screen ">
    <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto   flex justify-between py-4 md:p-4">
        <div className="bg-[#0F0F14] p-6 md:p-8 rounded-lg">
            <div className="flex items-center justify-center">
            <HiSignal className="text-white text-2xl md:text-4xl" />
            </div>
            <h1 className="text-[#9D9D9D] text-sm md:text-base py-4">Start new live</h1>
           <div className="flex justify-center"> <button onClick={()=>openModal()}><IoAddCircleOutline className="text-[#9D9D9D] text-xl md:text-2xl"  /></button>
        </div></div>
    </div>
    </div>
    </>
  )
}

export default StartLive
