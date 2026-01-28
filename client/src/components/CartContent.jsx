import { useCartContext } from '../context/cart_context'
import { Link } from 'react-router-dom'
import CartColumns from './CartColumns'
import CartItem from './CartItem'
import CartTotals from './CartTotals'
const CartContent = () => {
  const { cart, clearCart } = useCartContext()
console.log(cart)
  return (
    <div className="container pt-[2rem] md:pt-[5.8rem] ">
    <div className="  max-w-full     lg:max-w-6xl lg:mx-auto md:px-1  select-none lg:px-4 py-8">
    <CartColumns />
      {cart.map((item) => {
        return <CartItem key={item.id} {...item} />
      })}
      <hr />

      <div className='flex py-4 justify-between'>
        <div className='bg-transparent rounded-lg px-5 py-1  flex items-center md:py-3 border-[#6FC6D3] border-[1px]'>
        <Link className='text-[#6FC6D3] tracking-wider    text-xs md:text-base font-custom font-semibold border-[#6FC6D3]' to='/shop' >
          continue shopping
        </Link>
        </div>
        <button
          type='button'
          className='bg-[#6FC6D3] text-black text-xs md:text-base  font-semibold rounded-lg  font-custom px-5 py-3  '
          onClick={clearCart}
        >
          clear shopping cart
        </button>
      </div>
      <CartTotals />
      </div>
      </div>
  )
}
export default CartContent
