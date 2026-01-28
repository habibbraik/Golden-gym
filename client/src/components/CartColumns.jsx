const CartColumns = () => {
  return (
<div className='flex w-full justify-between items-end py-4 '>
      <div >
      <h2 className='text-[#6FC6D3] text-2xl md:text-5xl font-bold font-custom3'>CART</h2>
      </div>
      <div className='flex justify-between w-full '>
        <span></span>
        <span className="block md:hidden"></span>
        <h5 className='text-white flex w-[10%]  text-xs md:text-base font-semibold'>item</h5>
        <h5 className='text-white font-semibold hidden md:block text-xs md:text-base'>price</h5>
        <h5 className='text-white font-semibold  text-xs md:text-base'>quantity</h5>
        <h5 className='text-white font-semibold  text-xs md:text-base'>subtotal</h5>
        <span></span>
      </div>
     
      </div>
      
  )
}


export default CartColumns
