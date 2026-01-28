import { MdLocalPhone } from "react-icons/md";
const Hero = () => {

  return (

    <div  className="relative lg:h-screen  lg:flex  lg:items-end  w-full before:bg-[url('src/images/pexels-franco-monsalvo-13808097.jpg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[30%]  before:content-[''] before:w-full  before:bg-cover before:bg-center before:bg-no-repeat ">

<div className=" pt-[5.8rem] md:pt-[3.8rem] lg:pt-[0rem]    container lg:px-0      ">
 <div className="  py-4  md:py-24   max-w-md  lg:py-12  md:px-12 sm:max-w-xl md:max-w-7xl lg:px-8 lg:pt-24 lg:max-w-full  2xl:col-span-2 ">



      <h3 className="text-[#FCFCFC] text-[2.6rem] md:text-[4rem] lg:text-[5.125rem] relative   font-semibold   pt-4 lg:pt-12 font-custom letter  line mb-1 sm:mb-0 ">Building perfect</h3>
      <h3 className=" text-[#FCFCFC] text-[2.6rem] md:text-[4rem]  lg:text-[5.125rem] relative  font-semibold  lg:leading-[100px] font-custom leading-[1.1]">and healthy growth.</h3>




      <p className=" font-semibold md:font-normal text-xl max-w-s lg:max-w-full  lg:text-xl text-[#81859F] relative leading-[1.4] lg:leading-[30px] font-custom mb-4 lg:mb-12 letter  mt-6"> through various pathways Our unwavering commitment to excellence <br/> persists amidst the numerous available options.</p>
      <div className="flex flex-col items-start  lg:items-center pt-4 lg:pt-0 lg:flex-row gap-x-4  gap-y-2">
      <a className="inline-flex items-center justify-center relative whitespace-nowrap  h-10  w-fit" href="">
            <p className=" py-2 px-6 lg:px-5 text-base  lg:py-3 bg-[#BDBDF41A]  hover:bg-[#E4E4FF66] lg:text-sm font-semibold font-custom   bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25  text-[#252736] bg-[#fcfcfc] rounded-full   transition duration-300 ease-in-out">Chat with an Expert </p>

          </a>

        <a className="inline-flex item-center justify-center relative  whitespace-nowrap   py-2 md:py-2 w-fit" href="">
            <span className=" py-2 px-4 flex lg:px-5  text-base   lg:py-3 bg-[rgba(157,157,255,.05)]  hover:bg-[#BDBDF41A]  sm:py-3 lg:text-sm font-semibold font-custom justify-between bg-border-[#D1D1FB33] border border-solid border-[#4f5167] items-center  text-[#f5f5f8] rounded-full   transition duration-300 ease-in-out"><span className="pr-4">+213 781 087 478</span><div className="flex justify-center items-center text-sm bg-white rounded-full w-[25px] h-[25px]"> <MdLocalPhone className="w-[14px] h-[14px] md:w-[16px] md:h-[16px]  " style={{ color: 'black' }}  /></div>
      </span>

          </a>
          </div>


    </div>

        </div>

       </div>


  )
}

export default Hero
