import { useGlobalContext } from '../context/global_context';
import { IoMdCloseCircleOutline } from "react-icons/io";
const Model = () => {
  const { isModalOpen, closeModal } = useGlobalContext();
  return (
    <div className={isModalOpen ? 'modal-overlay show-modal ' : 'modal-overlay'}>
      <div className='modal-container select-none '>

        <button className='close-modal-btn' onClick={closeModal}>
        <IoMdCloseCircleOutline className='text-[#9D9D9D] text-2xl' />
        </button>
        <div className="container mx-auto px-4 md:px-8 py-12 ">
                  <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto  py- flex justify-between p-4">
        <h2 className='text-white font-semibold text-base sm:text-xl'>Starting a new live</h2>

</div>
<div>
                      <input
                      id='id'
                        type="text"
                        placeholder="live title"
                        className="rounded-lg focus:outline-none bg-[#0F0F14] py-2 md:py-3 px-2 md:px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-xs  md:text-sm font-[400] text-white "
                      /></div>
                      <div className='py-2 md:py-4'>
                      <textarea id="description" name="description" rows="2" cols="29" placeholder="live description" className="w-full focus:outline-none rounded-lg bg-[#0F0F14] text-white  placeholder:text-[#585858] placeholder:text-[13px] text-xs md:text-sm p-2 md:p-3 "></textarea> </div>
                      <div className='flex gap-x-4 items-center py-4 px-2 md:px-0'><h1 className='text-white text-xs md:text-sm font-semibold'>add thumbnail:</h1>
                      <img className="h-8 md:h-10" src="/src/images/Picture.svg" alt="" />
                      </div>
                      <br className="hidden md:block"/>
                          <br className="hidden md:block"/>
                          <br className="xs:hidden md:block"/>
                          <br className="xs:hidden md:block"/>
                            <br className="xs:hidden md:block"/>
                      <div className='flex justify-end'>
                      <div className='py-2 px-4 rounded-lg cursor-pointer grid place-items-center  bg-[#5B53FF]'>
                        <h1 className='text-white font-semibold text-xs  md:text-sm'>Start live</h1>
                      </div>
                      </div>
                      </div>

      </div>

    </div>
  );
};
export default Model;
