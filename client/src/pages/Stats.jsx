import { SidebarLive } from "../components";
import { GiBoxingGlove } from "react-icons/gi";
import { useEffect,useState } from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { useLoaderData } from "react-router-dom"
import { ChartsContainer } from "../components"
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import customFetch from "../utils/customFetch"
import { useOrdersContext } from "../context/order_context";
import { useUserContext } from "../context/userContext";
import { useProductsContext } from "../context/products_context";
import Product from "../../../models/Product";
import {Loading3} from "../components";


export const loader=async()=>{
  try {
    const response=await customFetch.get('users/admin/app-stats')
    const data=response.data

    return data
  } catch (error) {
    return error
  }
}



const Stats = () => {
  const{users}=useUserContext()
  const allUsers=users.filter(user=>(user.role==='user')).length
  const allUsersPro=users.filter(user=>(user.role==='userpro')).length
    const [progress, setProgress] = useState(0);
    const [progress1, setProgress1] = useState(0);
    const progressEndValue = (100)-(allUsersPro*100)/allUsers;
    const progressEndValue1 = 60;
    const speed = 100;

    useEffect(() => {
      const interval1 = setInterval(() => {
        setProgress1((prev) => {
          if (prev < progressEndValue1) {
            return prev + 8;
          } else {
            clearInterval(interval1);
            return prev;
          }
        });
      }, speed);

      const interval2 = setInterval(() => {
        setProgress((prev) => {
          if (prev < progressEndValue) {
            return prev + 8 ;
          } else {
            clearInterval(interval2);
            return prev;
          }
        });
      }, speed);

      return () => {
        clearInterval(interval1);
        clearInterval(interval2);
      };
    }, []);
    const data=useLoaderData()
    const{orders,totalRevenue,fetchOrders,orders_loading: loading}=useOrdersContext()
    useEffect(()=>{
      fetchOrders()
    },[])
if(loading){
  return <Loading3/>
}

    return (

        <div className="2xl:container 2xl:px-0  ">
          <div className="flex bg-[#0F0F14]    relative justify-between w-full ">
            <div className="hidden lg:block">
            <SidebarLive/>
            </div>


            <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full ">
              <div className=" xs:px-4 py-6 ">
                <div className="flex justify-between px-4 ">



                  <div className="flex gap-x-4 ">
                  <h1 className=" text-white text-2xl md:text-[2rem] font-semibold">Statistics</h1>
                  </div>
                  <div className="flex">
                <div className="px-3">
               <IoMdNotifications className='text-2xl md:text-3xl text-white' />
               </div>
                  <CgProfile className="text-2xl md:text-3xl text-[#5B53FF]" />
               </div>
                </div>
              </div>



              <div className="relative">
                <div className="container    shadowq  ">
                  <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto   py- flex justify-between">



                      <br/>


                  </div>


                </div>
              </div>


             <div className="py-8 xs:py-12 px-4 xs:px-6 ">
               <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div className="bg-[#0F0F14] rounded-[12px]   px-6 items-center py-6 flex  justify-between  ">
                    <div className="w-full ">
                        <div className="flex justify-between  items-center">
                                 <h2 className="text-[#DFDFDF] text-[16px] font-semibold ">Orders</h2>
                        <img src="/src/images/order.svg" alt="" />
                        </div>
                        <h2 className="text-[32px]  font-semibold  text-[#DFDFDF]">{orders.length}</h2>
                        <div className="flex items-center gap-x-1">
                       <div className="text-[#75F94C] flex items-center py-2"><MdOutlineArrowRightAlt className="text-[#75F94C] text-sm font-extrabold transform -rotate-90" /><p className="text-[12px] font-black">12%</p></div>
                        <p className="text-[12px]  text-[#DFDFDF]">increase this month</p>
                    </div></div>

                </div>
                <div className="bg-[#0F0F14] rounded-[12px] ">


                <div className="w-full px-6 py-6">
                        <div className="flex justify-between  items-center"><h1 className="text-[#DFDFDF] font-semibold">Total revenue</h1>  <img src="/src/images/total.svg" alt="" />
                        </div>
                        <h2 className="text-[26px] font-semibold text-[#DFDFDF]">{totalRevenue} DA</h2>
                        <div className="flex items-center gap-x-1">
                       <div className="text-[#75F94C] flex items-center py-2"><MdOutlineArrowRightAlt className="text-[#75F94C] text-sm font-extrabold transform -rotate-90" /><p className="text-[12px] font-black">6%</p></div>
                        <p className="text-[12px]   text-[#DFDFDF]">increase this month</p>
                    </div>
                    </div>
                </div>
                <div className="bg-[#0F0F14] rounded-[12px] row-span-2">




                <div className="p-8 ">
      <div className="flex flex-col ">
      <h1 className="text-[#DFDFDF]  font-semibold">Users</h1>
      <p className="text-[32px]  text-[#DFDFDF] font-semibold">{users.length}</p>
      <p className="text-[#DFDFDF] text-[12px] ">This month</p>
<div className="flex items-center justify-center pt-6 w-full">
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full " style={{ background: `conic-gradient(#5B53FF ${progress1 * 3.6}deg, #2015FF 0deg)` }}>
          <div className="absolute flex items-center justify-center w-12 h-12 bg-black rounded-full">

          </div>
        </div>
        </div>
        <div>
            <ul className="py-6 select-none">
                <li className="flex items-center"><div className="h-2 w-2 bg-[#5B53FF] rounded-full "></div><p className="text-[#DFDFDF] px-2 text-[14px]">Running</p></li>
                <li className="flex items-center"><div className="h-2 w-2 bg-[#2015FF] rounded-full "></div><p className="text-[#DFDFDF] px-2 text-[14px]">New</p></li>
                <li className="flex items-center"><div className="h-2 w-2 bg-white rounded-full "></div><p className="text-[#DFDFDF]  px-2 text-[14px]">Unactive</p></li>

            </ul>
        </div>
      </div>
    </div>





                </div>
                <div className="bg-[#0F0F14] rounded-[12px] row-span-2 ">
                <div className="p-8" >

      <h1 className="text-[#DFDFDF] font-semibold">Subscribers</h1>
      <p className="text-[32px] font-sans text-[#DFDFDF] font-semibold">{users.filter(user=>(user.role==='userpro')).length}</p>
      <div className="pt-10">
        <div className="relative transform rotate-180    flex items-center justify-center w-24 h-24 rounded-full " style={{ background: `conic-gradient(#5B53FF ${progress * 3.6}deg, #2015FF 0deg)` }}>
          <div className="absolute flex items-center justify-center w-12 h-12 bg-black rounded-full">

          </div>
        </div>
        </div>
        <div>
        <ul className="py-6 select-none">
                <li className="flex items-center"><div className="h-2 w-2 bg-[#5B53FF] rounded-full "></div><p className="text-white  px-2 text-[14px]">Total</p></li>
                <li className="flex items-center"><div className="h-2 w-2 bg-[#2015FF] rounded-full "></div><p className="text-white  px-2 text-[14px]">subscribes</p></li>

            </ul>
        </div>
        </div>
                </div>


                <div className="bg-[#0F0F14] rounded-[12px]  px-6 items-center py-6 flex justify-between  ">
                    <div className="w-full">
                        <div className="flex justify-between  items-center"><h1 className="text-[#DFDFDF]  font-semibold">Coaches</h1> <GiBoxingGlove className="text-[#5B53FF] text-4xl" />
                        </div>
                        <h2 className="text-[36px] font-semibold  text-[#DFDFDF]">{users.filter(user => user.role === "coache").length}</h2>
                        <div className="flex items-center gap-x-1">
                       <div className="text-[#75F94C] flex py-2 items-center">
                        <p className="text-[12px]   text-[#DFDFDF]">colaborative trainers</p>
                    </div></div></div>

                </div>


                <div className="bg-[#0F0F14] rounded-[12px]  px-6 items-center py-6 flex justify-between  ">
                    <div className="w-full">
                        <div className="flex justify-between  items-center"><h1 className="text-[#DFDFDF] font-semibold">AVG Live views</h1> <img src="/src/images/Eye.svg" alt="" />
                        </div>
                        <h2 className="text-[32px] font-semibold  text-[#DFDFDF]">134</h2>
                        <div className="flex items-center gap-x-1">
                       <div className="text-[#75F94C] flex items-center py-2">
                        <p className="text-[12px]  text-[#DFDFDF]">spectators per live </p>
                    </div></div>

                </div></div> </div>
                <div className="flex flex-col gap-y-8 md:gap-y-0 lg:flex-row  justify-between   py-8 ">
                <div className="bg-[#0F0F14] rounded-[12px] w-full lg:w-[49%] ">
                <div className="flex justify-center items-center h-full  ">
                  <div className="w-full flex flex-col p lg:py-0 py-8 ">
                <ChartsContainer data={data}/>
                </div>
                </div>
                </div>
<br className="hidden md:block lg:hidden"/>
<br className="hidden md:block lg:hidden"/>
<br className="hidden md:block lg:hidden"/>

                <div className="bg-[#0F0F14] rounded-[12px] w-full lg:w-[48%] p-8 ">
                <h4 className="text-white font-semibold text-sm xs:text-base py-4 tracking-wider">Latest Orders:</h4>
                <div className="flex justify-between gap-x-4 w-full pl-4  pr-32 xs:pr-8">
                    <h1 className="text-white text-xs md:text-base  font-semibold">Profile</h1>
                    <span></span>
                    <h1 className="text-white text-xs md:text-base  px-12 font-semibold">Status</h1>
                    <h1 className="text-white text-xs md:text-base  font-semibold">Price</h1></div>

                {/* <div className="py-2">
                <div className="bg-[#48485E] rounded-full w-full p-2">
                <div  className="flex items-center px-2 justify-between">  <div className='h-[35px] w-[35px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>username</h2>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>deliverd</h2>
                <h2 className="text-[#DFDFDF] text-sm font-semibold">400 da</h2>
                </div>
                </div>
                </div>


                <div className="py-2">
                <div className="bg-[#20222B] rounded-full w-full p-2">
                <div  className="flex items-center px-2 justify-between">  <div className='h-[35px] w-[35px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>username</h2>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>deliverd</h2>
                <h2 className="text-[#DFDFDF] text-sm font-semibold">400 da</h2>
                </div>
                </div>
                </div> */}

                {orders.map((order)=>{
                  return(
                  <div key={order._id} className="py-2">
                  <div className={` ${order.status==='Processing'?'bg-[#20222B]':'bg-[#48485E]'} rounded-full w-full p-2`}>
                  <div  className="flex items-center px-2 justify-between">  <div className='h-6 w-6 md:h-9 md:w-9 rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-xs md:text-sm" /></div>
                  <h2 className='text-[#DFDFDF] text-xs md:text-sm font-semibold'>{order.firstName}</h2>
                  <h2 className='text-[#DFDFDF] text-xs md:text-sm font-semibold'>{order.status}</h2>
                  <h2 className="text-[#DFDFDF] text-xs md:text-sm font-semibold">{order.total} da</h2>
                  </div>
                  </div>
                  </div>
                  )
                }
              ).slice(0,4)
                }



                {/* <div className="py-2">
                <div className="bg-[#20222B] rounded-full w-full p-2">
                <div  className="flex items-center px-2 justify-between">  <div className='h-[35px] w-[35px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>username</h2>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>deliverd</h2>
                <h2 className="text-[#DFDFDF] text-sm font-semibold">400 da</h2>
                </div>
                </div>
                </div> */}



                {/* <div className="py-2">
                <div className="bg-[#48485E] rounded-full w-full p-2">
                <div  className="flex items-center px-2 justify-between">  <div className='h-[35px] w-[35px] rounded-full flex items-center justify-center bg-[#646464]'><FaUser className="text-white text-sm" /></div>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>username</h2>
                <h2 className='text-[#DFDFDF] text-sm font-semibold'>deliverd</h2>
                <h2 className="text-[#DFDFDF] text-sm font-semibold">400 da</h2>
                </div>
                </div>
                </div> */}
                </div>

               </div>
            </div>
          </div>
        </div>
        </div>
  );
};

export default Stats;