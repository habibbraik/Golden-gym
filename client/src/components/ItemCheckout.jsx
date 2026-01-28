const ItemCheckout = ({ name, price, amount,subtitle,image}) => {
  return (
    <div className='flex gap-x-4  items-center justify-between'>

    <div className='flex gap-x-4 '>
      <div className=''>
  <div className="relative bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl w-fit flex justify-center items-center">
    <div className='bg-[#6FC6D3]  absolute  flex items-center justify-center h-5 w-5 rounded-full -bottom-[5%] -right-[5%]'><h1 className='text-black text-xs font-semibold'>{amount} </h1></div>
        {/* <img className=" w-full" src="/src/images/Vectorr.svg" alt="" /> */}
        <img className=" w-fulL h-32" src={image} alt="" />

     </div></div>
   <div className='flex items'>  <h1 className='text-[#B5B5B5] text-xs max-w-[200px]'><span className='text-[#6FC6D3]  md:text-lg font-custom3'>{name}</span><br/>
{subtitle}</h1></div></div>
<h1 className='text-white text-sm font-semibold'>{price}DA</h1>
  </div>

  )
}

export default ItemCheckout
