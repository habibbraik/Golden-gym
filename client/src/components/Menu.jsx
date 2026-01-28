import { IoMdNotifications } from "react-icons/io";
const Menu = ({title,icon,profile}) => {
  return (
    <div className="shadowq">
    <div className="px-6 py-6 container ">
      <div className="flex justify-between">
     <br />

     <div className="flex items-center gap-x-1 ">
      <div>
     <IoMdNotifications className='text-2xl md:text-3xl text-white' />
     </div>

        {profile}
     </div>
      </div>
      <div>

      </div>
    </div>
    <div className="relative">
      <div className="container  ">
        <div className="max-w-md sm:max-w-xl lg:max-w-6xl   lg:px-2 py- flex  justify-between py-4">
       <div className="flex items-center gap-x-4 md:gap-x-8">
        <h1 className=" text-white text-xl md:text-[2rem] font-semibold">{title}</h1>
        {icon}
        </div>
         <br/>

        </div>


      </div>
    </div>
    </div>
  )
}

export default Menu
