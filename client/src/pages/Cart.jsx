import { useCartContext } from '../context/cart_context'
import { Link } from 'react-router-dom'
import { CartContent } from '../components'

const Cart = () => {
  const { cart } = useCartContext()

  if (cart.length < 1) {
    return (

      <div className='pt-[5.8rem] bg-black h-screen flex justify-center items-center'>
      <div className='bg-black'>
        <div className='empty  '>

          <h2 className=' text-4xl font-bold text-[#6FC6D3] font-custom'>Your cart is empty</h2>
          <div className='mx-auto w-max py-12'><Link to='/shop' className='btn w-fit font-custom px-12 bg-[#6FC6D3] text-black font-bold  border-transparent'>
            fill it
          </Link></div>
          </div>

      </div>
      </div>

    )
  }
  return (
    <main className='bg-black min-h-screen'>
      <div className='bg-black '>
      <CartContent/>
      </div>
    </main>
  )
}



export default Cart
