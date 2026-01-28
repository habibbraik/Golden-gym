import { TbCircleCheck } from "react-icons/tb";
import { MdOutlineLiveTv } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import { MdCastForEducation } from "react-icons/md";
const ElevateYourEvolution = () => {
  return (
    <div className="   rounded-[3rem] ">


    <div className =" relative  rounded-t-[3rem] w-full before:bg-[url('/src/images/pexels-gantas-vaičiulėnas-5956908.jpg')]  before:absolute 3xl:h-screen flex items-end before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[10%]  before:content-[''] before:w-full  before:bg-cover before:bg-center before:bg-no-repeat ">
  <div className="container  rounded-lg px-12   ">
  <div className="  relative py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">
    <h3 className="text-xl text-[#FFB800] font-medium mb-2 lg:mb-6 font-custom">Elevate Your Evolution</h3><p className="text-[1.5rem] md:text-[2.5rem] lg:text-[4.5rem] text-[#FCFCFC] font-semibold lg:leading-[70px] mb-4 font-custom">Exploring  Cutting-Edge <br className="hidden lg:block"/> Features <br className="hidden md:block lg:hidden"/> for Progress in Online Coaching </p>
  <p className="text-lg md:text-xl text-[#81859F]  font-custom">  In the ever-evolving landscape of online coaching, our platform<br className="hidden lg:block"/> stands out with a host of innovative features aimed  at transforming<br className="hidden lg:block"/> your learning journey. From live video sessions that bring real-time <br className="hidden lg:block"/> interaction  with certified coaches to personalized coaching plans. </p>

  <a className="flex  item-center justify-start  py-8" href="">
  <span className=" px-8    py-3 bg-[#BDBDF41A]  hover:bg-[#E4E4FF66] text-[14px] font-semibold font-google-sans    bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25  text-[#f5f5f8] rounded-full  transition duration-300 ease-in-out font-custom  ">Learn more</span>
      </a>
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
    <div><MdOutlineLiveTv className="w-[25px] h-[25px] mb-4" style={{ color: '#FFB800' }} /><h6 className="text-[16px] text-[#F5F5F8] font-semibold font-custom mb-1" >Live Video Registration</h6><p className="text-[#81859F] font-custom">Users can easily register for live video coaching sessions conducted by certified coaches.</p></div>
    <div><MdCastForEducation className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }} /><h6 className="text-[16px] text-[#F5F5F8] font-semibold font-custom mb-1">Field of Combat Selection</h6><p className="text-[#81859F] font-custom">A feature allowing users to choose their preferred field of combat, such as MMA, kickboxing, boxing, or judo.</p></div>
    <div><TbCircleCheck className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }}/><h6 className="text-[16px] text-[#F5F5F8] font-semibold font-custom mb-1">Interactive Team Selection</h6><p className="text-[#81859F] font-custom">Users can join or form teams based on their combat preferences.</p></div>
    <div><IoSearchSharp className="w-[25px] h-[25px] mb-3 " style={{ color: '#FFB800' }} /><h6 className="text-[16px] text-[#F5F5F8] font-semibold font-custom mb-1">Personalized Coaching Plans</h6><p className="text-[#81859F] font-custom">Tailored coaching plans based on the chosen field of combat and individual skill levels.</p></div>
    </div>
    </div>
    </div>
    </div>
    </div>


  )
}

export default ElevateYourEvolution
