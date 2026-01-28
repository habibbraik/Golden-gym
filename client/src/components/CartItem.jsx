import AmountButtons from './AmountButtons'
import { FaTrash } from 'react-icons/fa'
import { useCartContext } from '../context/cart_context'
// eslint-disable-next-line react/prop-types
const CartItem = ({ id,  name,sizes, price, amount,flavors,subtitle,image}) => {
  const { removeItem, toggleAmount } = useCartContext()
  const increase = () => {
    toggleAmount(id, 'inc')
  }
  const decrease = () => {
    toggleAmount(id, 'dec')
  }
  console.log(image)
  return (
    <div className='  flex w-full justify-between items-center py-8  border-t-[1px] border-t-[#6FC6D3] border-b-[1px] border-b-[#6FC6D3]'>
      <div className='flex  items-center     md:max-w-full'>
        <div className="bg-gradient-to-br  from-[#525252] from-36%  to-[#000000] to-25%  h-full w-16 xs:w-32 rounded-xl border-[#6FC6D3] border-2   flex justify-center items-center ">

       <img className="w-full rounded-xl  " src={image} alt="" />

    </div>
        <div className='flex items-center ml-2 xs:ml-4 md:mx-4 '>
          <div className=''>
          <h5 className='text-[#6FC6D3] text-xs xs:text-xs  md:text-base font-semibold font-custom3'>{name}</h5>
          <h5 className='text-[#6FC6D3] hidden xs:block xs:text-xs   xs:max-w-[10rem] md:max-w-full  md:text-base font-semibold font-custom3'>{subtitle}</h5>
          <div className='flex items-center gap-x-4'><h3 className='text-white font-semibold text-xs md:text-sm'>Size:</h3>
          <p className='text-white font-semibold   text-xs md:text-sm'>{sizes}</p>
          </div>
          <div className='flex items-center gap-x-4'>
         <h3 className='text-white font-semibold text-xs md:text-sm'>Flavor:</h3>
         <p className='text-white font-semibold text-xs  md:text-sm'>{flavors}</p>
         </div>
         </div>
         </div>
         <div>
          <h5 className='font-semibold text-white text-xs md:text-base  hidden md:block'>{price} Da</h5>
          </div>
      </div>
      <AmountButtons amount={amount} increase={increase} decrease={decrease} />
      <h5 className='font-semibold text-white text-xs md:text-base'>{price * amount} Da</h5>
      <button className='remove-btn' onClick={() => removeItem(id)}>
        <FaTrash className='text-[#6FC6D3] text-xs   md:text-base' />
      </button>
    </div>
  )
}



export default CartItem
