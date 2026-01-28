import  { useEffect, useState } from "react";
import { Link, useLocation, useParams, useNavigation } from "react-router-dom";
import { CgMenuGridO } from "react-icons/cg";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Logo2 from "./Logo2";
import { Navigate } from 'react-router-dom';
import NavLinks1 from "./NavLinks1";
import { CgProfile } from "react-icons/cg";
import { useCartContext } from "../context/cart_context";
import { useGlobalContext } from "../context/global_context";
import Loading from "./Loading";
import { useUserContext } from "../context/userContext";
import { useNavigate } from 'react-router-dom'
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
const Navbar = () => {
const navigate = useNavigate();
const{clearCart,total_items, total_amount}=useCartContext()
const {user,fetchUser,loading,    clearUser}=useUserContext()
const logoutUser = async () => {
  try {
    await customFetch.get('/auth/logout')
    clearCart()
    clearUser()
    toast.success('logout successfully');
    return navigate('/login')
  } catch (error) {
    toast.error(error?.response?.data?.msg)
    return error
  }
}



  const { id } = useParams();
  const { isBlue, setIsBlue,openSidebar  } = useGlobalContext();
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const isPageLoading = navigation.state === 'loading';

  const [isLoading, setIsLoading] = useState(true);
  const [isDelayedLoading, setIsDelayedLoading] = useState(true);

  useEffect(() => {
    if (
      pathname === "/supplements" ||
      pathname === "/shop" ||
      pathname === "/contact" ||
      pathname === "/checkout" ||
      pathname === `/product/${id}` ||
      pathname === "/cart" ||
      pathname === "/subscribe"
    ) {
      setIsBlue(true);
    } else {
      setIsBlue(false);
    }


    setIsLoading(isPageLoading);
  }, [pathname, id, setIsBlue, isPageLoading]);
    useEffect(() => {
      if (!user) {
        fetchUser();
      }
    }, [user,fetchUser]);
 useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        setIsDelayedLoading(false);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = 'auto';
      setIsDelayedLoading(false);
    }

    // Clean up function to reset the overflow property when the component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);

  if (isDelayedLoading) {
    return <Loading />;
  }


  return (
    <nav className="fixed top-0 z-[99] w-full bg-transparent  lg:w-full border-b-[1.5px] border-[#bbbcc7] backdrop-blur-[12px] h-[3.8rem] md:h-[4.8rem] lg:h-[5.8rem] border-opacity-20">
      <div className="mx-auto lg:max-w-7xl  px-6 lg:px-8 flex justify-between items-center h-full">
        {isBlue ? <Logo2 className="h-10 w-10  lg:w-12 lg:h-12  " /> : <Logo className="h-10 w-10    lg:w-12 lg:h-12" />}
        {isBlue ? <NavLinks1 /> : <NavLinks />}
        {user ? (

        <div className=" items-center hidden md:flex whitespace-nowrap md:pl-8 lg:pl-4 ">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <div className="indicator">
                <svg xmlns="http://www.w3.org/2000/svg" className=" h-6 text-[#6FC6D3] w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="badge badge-sm indicator-item bg-[#6FC6D3] border-[#6FC6D3] text-black">{total_items}</span>
              </div>
            </div>
            <div tabIndex={0} className="mt-3 z-[1] ss card card-compact bg-black dropdown-content w-52 shadow">
              <div className="card-body">
                <span className="font-bold text-lg text-white">{total_items} Items</span>
                <span className="text-[#6FC6D3]">Subtotal: {total_amount} DA</span>
                <div className="card-actions">
                  <Link to='/cart'>
                    <button className="btn bg-[#6FC6D3] border-[#6FC6D3] text-black font-bold btn-block">View cart</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="dropdown dropdown-end  pl-2  ">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-9 lg:w-10 rounded-full ">

  {user.avatar ? (
    <img src={user.avatar} />
  ) :    <div className="flex items-center justify-center pt-[2px] "> <CgProfile className="text-3xl text-[#6FC6D3]" /></div>}
              </div>
            </div>
            <ul tabIndex={0} className="menu ss menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-black rounded-box w-52">
              <li>
                <Link to='/live' className="justify-between text-[#47ebeb] py-2">
                  Profile
                  <span className="badge bg-[#47ebeb] border-[#47ebeb]">New</span>
                </Link>
              </li>
              <li><Link to='/live/settings' className="text-[#47ebeb] py-2">Settings</Link></li>
              <li><Link to='/live/orders-user' className="text-[#47ebeb] py-2">Orders</Link></li>
              <li><Link onClick={logoutUser} to='/' className="text-[#47ebeb] py-2">Logout</Link></li>
            </ul>
          </div>
        </div>
      ) : (
        <Link to="/login" className={`bg-transparent hidden md:block font-custom select-none border-2 ld:px-5 px-4 py-2 whitespace-nowrap lg:py-2 text-sm lg:text-base rounded-full ${isBlue ? 'border-[#47ebeb] text-[#47ebeb]' : 'border-[#FFB800] text-[#FFB800]'}`}>
          Start Free Trial
        </Link>
      )}
       <Link className="md:hidden" onClick={openSidebar}><div className=" cursor-pointer md:hidden">
        {isBlue ?  <CgMenuGridO className="text-[#47ebeb] text-3xl" />:<CgMenuGridO className="text-[#FFB800] text-3xl" />  }
        </div></Link>
      </div>
    </nav>
  );
};

export default Navbar;
