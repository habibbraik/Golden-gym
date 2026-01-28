import { useCartContext } from '../context/cart_context'
import { Link } from 'react-router-dom'
import { useUserContext } from '../context/userContext'
const CartTotals = () => {
  const { total_amount, shipping_fee ,discount} = useCartContext()
const{user}=useUserContext()
  return (
      <div className='w-[100%] flex justify-end'>
      <div className='w-full md:w-[70%] lg:w-[50%] '>      <div className='pt-12 xs:pt-24'>
      <div
    className='border-b-[#2D8997] p-4 border-4 border-[#2D8997] border-t-2 border-l-2 border-r bg-[#6FC6D3]'
    style={{ background: 'rgba(111, 198, 211, 0.14)' }}
  >
    <h1 className='text-white font-semibold text-base xs:text-lg font-custom3'>CART TOTALS</h1>
  </div>
  <div className='border-[#2D8997] border-2    md:p-8'>

  <div className='py-4 bg-[#0F0F0F]'>
   <div
    className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white xs:p-4 w-full '
    placeholder='Card Number'
    >

    </div>
    <div className='flex justify-between w-full'>

    </div>
    <div className='px-4 xs:px-8'>
      <div className='flex items-center justify-between'>
      <h5 className='text-[#B5B5B5] text-xs xs:text-lg font-semibold xs:py-4'>
             subtotal :
           </h5>
           <p className='text-[#B5B5B5] text-xs xs:text-lg font-semibold py-4 xs:py-8'>
           <span className='text-white font-semibold'>{total_amount} Da</span>
           </p>
           </div>
           <div className='flex items-center justify-between'>
            <h5 className='text-[#B5B5B5] text-xs xs:text-lg font-semibold py-4 xs:py-8 justify-between'>shipping fee :</h5>
            <p><span className='text-white text-xs xs:text-lg font-semibold'>{shipping_fee} Da</span></p>
           </div>
           <div className='flex items-center justify-between'>
            <h5 className='text-[#6FC6D3] text-xs xs:text-lg font-semibold py-4 xs:py-8 justify-between'>Discount :</h5>
            <p><span className='text-[#6FC6D3] text-xs xs:text-lg font-semibold'>{discount} Da</span></p>
           </div>
           <hr />
           <div className='flex justify-between items-center w-full'>    <h4 className='text-[#B5B5B5] text-xs xs:text-lg font-semibold py-8'>
             order total :</h4><span className='text-white text-xs xs:text-lg font-semibold'>{(total_amount + shipping_fee)-discount} Da</span>

    </div></div>

  </div>
  </div>
  <div className='py-8'>

  {user? <Link to='/checkout'> <div className='btn grid place-items-center font-custom bg-[#6FC6D3] border-[#2D8997] border-[1px]'><h1 className='text-black font-bold text-sm xs:text-base md:text-lg'> Proceed to checkout</h1></div></Link>
  :<Link to='/login'> <div className='btn grid place-items-center font-custom bg-[#6FC6D3] border-[#2D8997] border-[1px]'><h1 className='text-black font-bold text-sm xs:text-base md:text-lg'> Login </h1></div></Link>   } </div>
  </div>

  </div>

  </div>
  )
}



export default CartTotals
