import { Link } from 'react-router-dom'
import customFetch from "../utils/customFetch";
import { CgProfile } from "react-icons/cg";
import { useCartContext } from '../context/cart_context';
import { toast } from "react-toastify";
import { useUserContext } from '../context/userContext';
const Profile = () => {
  const{clearCart}=useCartContext()
  const logoutUser = async () => {
    try {
      await customFetch.get('/auth/logout')
      clearCart()
      toast.success('logout successfully');
      return navigate('/login')
    } catch (error) {
      toast.error(error?.response?.data?.msg)
      return error
    }
  }
  const { user} = useUserContext();
  return (
    <div className="dropdown dropdown-end  pl-4">
        <div className="avatar flex justify-center items-center md:pl-4">

        <div tabIndex={0} className="w-7 md:w-10   rounded-full  cursor-pointer ring ring-primary ring-offset-base-100 ">
        {user.avatar ? (
            <img src={user.avatar} />
          ) : <div className='flex items-center justify-center h-full '> <img   src="/src/images/467402b527e7a73557c8af213a48dd97.jpg" alt="" /></div> }
        </div>
        </div>
        <ul tabIndex={0} className="menu ssm menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-[#0F0F14] rounded-box  w-40 md:w-52">

        <li>

          <Link to='/live' className="justify-between   text-white text-xs    md:text-sm md:py-2">
            Profile
            <span className="badge bg-[#4a00ff] text-white text-[0.6rem]    md:text-xs border-[#4a00ff]">New</span>
          </Link>
        </li>
        <li>

<Link to='/' className="justify-between   text-white text-xs    md:text-sm md:py-2">
  Home
</Link>
</li>
        <Link to='/live/settings'  className="text-white text-xs    md:text-sm md:py-2 px-3">Settings</Link>
        <Link to='/live/orders-user'  className="text-white text-xs    md:text-sm md:py-2 px-3">my orders</Link>
        <Link onClick={logoutUser} to='/login' className="text-white md:py-2 text-xs    md:text-sm px-3">Logout</Link>
      </ul>
     </div>
  )
}

export default Profile
