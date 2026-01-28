import { Sessions } from "../components"
import { IoAddCircleOutline } from "react-icons/io5";
import { Model2 } from "../components";
import { useGlobalContext } from "../context/global_context";
const Session = () => {
  const{openModal2}=useGlobalContext()
  return (
    <>
    <Model2/>
<div className="container mx-auto py-4 md:p-4 h-screen">
                  <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto lg:px-2 flex justify-between py-4">
                  <div className="grid grid-cols-1 gap-y-4 w-full">
                  <div className="flex justify-between w-fit gap-x-4 items-center bg-[#0F0F14] rounded-full px-5 py-2 xs:py-3 md:py-4">
                  <button onClick={()=>openModal2()}> <IoAddCircleOutline className="text-xl md:text-2xl text-[#C0C0C0] " /></button>
      <h1 className="text-white text-xs md:text-sm font-semibold">schedule new session</h1>
    </div>
                  <Sessions/>
                  <Sessions/>
                  <Sessions/>
                  <Sessions/>
                  </div>
                          </div>
    </div>
    </>
  )
}

export default Session
