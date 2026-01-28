const RedProducts = () => {
  return (
    <div className=" bg-[#1D1D27] w-full flex justify-between items-center py-3 px-12">
    <input type="checkbox" className="check"  />
    <div className="flex items-center gap-x-8"><img className="h-8" src="/src/images/Picture.svg" alt="" />  <h2 className='text-[#DFDFDF] text-[14px]   '>prod2</h2></div>
        <h2 className='text-[#DFDFDF] text-[14px]  '>cart2</h2>
        <h2 className='text-[#DFDFDF] text-[14px]  '>500da</h2>
        <h2 className='text-[#DFDFDF] text-[14px] '>13</h2>
        <h2 className='text-[#DFDFDF] text-[14px]  '>13</h2>
        <div className='flex items-center gap-x-2'><div className=" bg-[#9E1010] h-[10px] w-[10px] rounded-full"></div><h2 className="text-[#DFDFDF] text-[14px]  font-semibold">unactive</h2></div>
        </div> 
  )
}

export default RedProducts
