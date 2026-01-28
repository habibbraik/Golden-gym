import { useGlobalContext } from "../context/global_context";
import { IoMdCloseCircleOutline } from "react-icons/io";
const Model2 = () => {
    const { isModal2Open, closeModal2 } = useGlobalContext();
      return (
        <div className={isModal2Open ? 'modal-overlay  show-modal ' : 'modal-overlay '}>
          <div className='modal-container select-none'>

            <button className='close-modal-btn' onClick={closeModal2}>
            <IoMdCloseCircleOutline className='text-[#9D9D9D] text-2xl' />
            </button>
            <div className="container mx-auto px-4 md:px-8 py-12 h-full ">
                      <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto  py- flex justify-between p-4">
            <h2 className='text-white font-semibold  text-base md:text-xl'>Scheduling new session</h2>

    </div>
    <div>
        <p className="text-white text-xs md:text-sm p-2">Type:</p>

                          <select
                          id='id'
                            type="text"
                            placeholder="live title"
                            className="rounded-lg focus:outline-none bg-[#0F0F14] py-2 md:py-3 md:px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-xs md:text-sm font-[400] text-white "
                          >
                          <option value="repetitive">repetitive</option>
                          <option value="one time">one time</option>
                          </select>

                          </div>
                          <div className='py-4'>
                          <p className="text-white text-xs md:text-sm p-2">
                          date & time:
                          </p>
                        <div className="flex gap-x-8">
                          <input
                          id='id'
                            type="date"
                            placeholder="live title"
                            className="rounded-lg focus:outline-none bg-[#0F0F14] py-2 md:py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-xs md:text-sm font-[400] text-white "
                          />
                          <input
                          id='id'
                            type="time"
                            placeholder="live title"
                            className="rounded-lg focus:outline-none bg-[#0F0F14] py-2 md:py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-xs md:text-sm font-[400] text-white "
                          />
                          </div>
                          </div>
                          <br />
                          <br className="hidden lg:block"/>
                          <br className="hidden lg:block"/>
                          <br className="xs:hidden lg:block"/>
                          <br className="xs:hidden md:block"/>
                            <br className="xs:hidden md:block"/>



                          <div className="flex  justify-end items-end h-fit">
                          <div className='py-2 px-6 rounded-lg cursor-pointer grid h-fit place-items-center  bg-[#5B53FF]'>
                            <h1 className='text-white font-semibold text-xs md:text-sm'>Done</h1>
                          </div>
                          </div>

                          </div>

          </div>

        </div>

  )
}

export default Model2
