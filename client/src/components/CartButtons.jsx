import { MdShoppingCart } from "react-icons/md";
import { Link } from 'react-router-dom'
// import { useProductsContext } from '../context/products_context'
import { useCartContext } from '../context/cart_context'
// import { useUserContext } from '../context/user_context'
const CartButton = () => {
//   const { closeSidebar } = useProductsContext()
  const { total_items } = useCartContext()
//   const { loginWithRedirect, myUser, logout } = useUserContext()
  return (  
    <div>

      <Link to='/cart' className='text-[#6FC6D3] gap-x-2'>


        <span className='flex'>
          <MdShoppingCart  className='text-3xl' />

          <sup className='text-md font-sans  font-bold text-[#6FC6D3]'><div className="h-4 w-4 flex items-center justify-center rounded-full bg-[#6FC6D3] text-black text-xs ">{total_items}</div></sup>
        </span>

      </Link>

    </div>
  )
}

export default CartButton
