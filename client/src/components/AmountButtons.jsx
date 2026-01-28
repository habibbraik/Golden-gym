import { FaPlus, FaMinus } from 'react-icons/fa'

const AmountButtons = ({ increase, decrease, amount }) => {
  return (
    <div className='flex gap-x-3 items-center'>
      <button type='button' className='text-white ' onClick={decrease}>
        <FaMinus className='text-xs md:text-base' />
      </button>
      <h2 className='text-white  text-sm md:text-xl '>{amount}</h2>
      <button type='button' className='text-white ' onClick={increase}>
        <FaPlus className='text-xs md:text-base' />
      </button>
    </div>
  )
}


export default AmountButtons
