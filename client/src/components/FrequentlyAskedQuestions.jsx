import { useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
const FrequentlyAskedQuestions = () => {
  const [showInfo, setShowInfo] = useState(false); 
  const [showInfo0, setShowInfo0] = useState(false);  
  const [showInfo1, setShowInfo1] = useState(false);  
  const [showInfo2, setShowInfo2] = useState(false); 
  const [showInfo3, setShowInfo3] = useState(false);
  const [showInfo4, setShowInfo4] = useState(false);  
  const [showInfo5, setShowInfo5] = useState(false);
  const [showInfo6, setShowInfo6] = useState(false);  
  const [showInfo7, setShowInfo7] = useState(false);  
  return (
    <div>
         <div className="container  rounded-lg    ">
         <div className="  py-12 md:px-12   max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">
      <div className="p-8  md:p-16 lg:p-28 bgg rounded-[2rem] bg-[#0d0d18] border-[1px] border-[rgba(189,189,244,.1)]  "><h1 className="text-[#FCFCFC] text-2xl md:text-3xl lg:text-5xl font-semibold  font-custom leading-[1.2] lg:leading-[60px]">Frequently asked<br/> questions </h1><ul>
    <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo(!showInfo)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">How do monthly and annual pricing differ?{showInfo ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl  lg:text-3xl" /></li>}</li>
        </button>
        {showInfo && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo0(!showInfo0)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">How many users are included in Pro and Team plans?{showInfo0 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo0 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo1(!showInfo1)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">Is there a minimum contract length?{showInfo1 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3]  text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo1 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">How many users are included in Pro and Team plans?</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo2(!showInfo2)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">How does the free trial work?{showInfo2 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo2 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo3(!showInfo3)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">Will I be charged sales tax?{showInfo3 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo3 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo4(!showInfo4)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">Who on my account can add paid users?{showInfo4 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo4 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo5(!showInfo5)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">What happens if I exceed my current plan limits?{showInfo5 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-xl  lg:text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo5 && <ul>
          <p className="font-custom text-[#81859f] text-xs md:text-base ">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo6(!showInfo6)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">Can I upgrade my plan mid-cycle?{showInfo6 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo6 && <ul>
          <p className="font-custom text-xs md:text-base  text-[#81859f]">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
        <li className="border-3 py-[1rem] border-b border-[rgba(189,189,244,.1)]"><button className='flex items-center justify-between w-full' onClick={() => setShowInfo7(!showInfo7)}>
    <li className="text-xs md:text-base py-[1rem] flex justify-between w-full font-semibold  font-custom text-[#FCFCFC]">How can I get more than 15 users?{showInfo7 ?<li> <MdOutlineKeyboardArrowDown className="text-[#36384a] text-3xl" /> </li>:<li><MdOutlineKeyboardArrowUp className="text-[#9191a3] text-xl lg:text-3xl" /></li>}</li>
        </button>
        {showInfo7 && <ul>
          <p className="font-custom text-xs md:text-base  text-[#81859f]">When you subscribe to the monthly plan, you will automatically be charged monthly until you cancel. We offer a 13% discount on annual plans. When you subscribe to the annual plan, you will automatically be charged annually, and your subscription will automatically renew annually until you cancel.</p></ul>}
        </li>
      </ul>
      </div></div>
      
</div>
<div className="py-12 lg:py-24"><h3 className="pb-4 lg:pb-8 text-white text-2xl md:text-3xl lg:text-5xl font-custom tracking-tight  font-semibold text-center leading-[1.3] lg:leading-[60px] mt-8">Transform your team’s workflow with <br/> Golden gym.</h3>
<div> <a className="flex item-center justify-center px-5  py-2" href="">  
<span className=" px-6 lg:px-8   py-2 lg:py-3  hover:bg-[#E4E4FF66] text-xs  md:text-sm font-semibold font-custom   borg  bg-border-[#D1D1FB33] border-2 border-solid border-[#BDBDF41A] text-[#252736]  bg-white rounded-full   transition duration-300 ease-in-out">Start Free Trial</span>
  </a>





</div>

    </div>
    </div>
  )
}

export default FrequentlyAskedQuestions
