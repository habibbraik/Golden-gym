import { MdSubscriptions } from "react-icons/md";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { LuListOrdered } from "react-icons/lu";
import { ImStatsDots } from "react-icons/im";
import { FaUsers } from "react-icons/fa6";
import { TbSettingsCog } from "react-icons/tb";
import { RiDashboard3Fill } from "react-icons/ri";
import { IoSettings } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";


export const linksNavbar = [
    {text:'MA FITNESS' , path:'/' ,id:1},
    {text:'Coaching' , path:'coaching' ,id:2},
    {text:'Supplements' , path:'supplements' ,id:3},
    // {text:'Live' , path:'live' ,id:4},
    {text:'Shop' , path:'shop' ,id:5},
    {text:'Contact' , path:'contact',id:6},
    // {text:'Checkout' , path:'checkout',id:7},

]
export const linksSidebar = [
    {text:'Users list' , path:'/dashboard' ,icon:<FaUsers  className="text-xl " />,id:1},
    {text:'Stats' , path:'/dashboard/stats',icon:<ImStatsDots  className="text-xl" /> ,id:2},
    {text:'Subscribers' , path:'/dashboard/subscribers',icon:<MdSubscriptions className="text-xl " /> ,id:3},
    {text:'Products' , path:'/dashboard/products',icon:<MdOutlineProductionQuantityLimits  className="text-xl " /> ,id:4},
    {text:'Orders' , path:'/dashboard/orders',icon:  <LuListOrdered  className="text-xl " /> ,id:5},
    {text:'Advanced  Settings' ,path:'/dashboard/advanced-settings',icon:<TbSettingsCog className="text-xl "  />,id:6},

    // {text:'Log out' , path:'/login',icon:<MdLogout  className="text-xl  rotate-180 " />,id:7},

]

export const linksSidebarUser=[
    {text:'Dashboard' , path:'/dashboard-user' ,icon:<RiDashboard3Fill  className="text-xl " />,id:1},
    {text:'profile edit' , path:'.',icon:<FaEdit className="text-xl" /> ,id:2},
    {text:'settings' , path:'/live/settings',icon:<IoSettings className="text-xl " /> ,id:3},
    {text:'my orders' , path:'/live/orders-user',icon:  <LuListOrdered  className="text-xl " /> ,id:5},
]

export const linksCoache=[
    {text:'videos' , path:'.' ,id:1},
    {text:'feedbacks' , path:'/dashboard-caoch/feedbacks',id:2},
    {text:'sessions' , path:'/dashboard-caoch/sessions' ,id:3},
    {text:'start live' , path:'/dashboard-caoch/start-live',id:4},
]
export const linksUser=[
    {text:'videos' , path:'/dashboard-user'  ,id:1},
    {text:'feedbacks' ,path:'feedbacks',id:2},
    {text:'sessions' , path:'session',id:3},

]

