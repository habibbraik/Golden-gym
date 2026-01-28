import { useState } from "react"
const PurpleProducts = ({name,category,price,inventory,Sold,_id,onProductSelection,status}) => {
  const [isChecked, setIsChecked] = useState(false);
  const handleCheckboxChange = (event) => {
    const isChecked = event.target.checked;
    setIsChecked(isChecked);
    onProductSelection(_id, isChecked);
  };
  return (
      <div className={`${status === true ?'bg-transprent':'bg-[#1D1D27]' } w-full flex justify-between items-center py-3 pl-4  md:px-12`}>
    <input type="checkbox" checked={isChecked} onChange={handleCheckboxChange} className="check"  />
  <div className="flex items-center gap-x-2 md:gap-x-8"><img className="h-6 md:h-8" src="/src/images/Picture.svg" alt="" />  <h2 className='text-[#DFDFDF] hidden sm:block text-xs sm:text-sm '>{name.slice(0, 5)}</h2></div>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm  '>{category}</h2>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm  '>{price}da</h2>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm  '>{inventory}</h2>
        <h2 className='text-[#DFDFDF] text-xs sm:text-sm  '>{Sold}
</h2>
       {/* <div className='flex items-center pr-4 gap-x-2'><div className=" bg-[#5B53FF] h-[10px] w-[10px]  rounded-full"></div><h2 className="text-[#DFDFDF] text-[14px]  font-semibold">active</h2></div>
        </div>  */}
        {status === true ? (
  <div className='flex items-center pr-4 gap-x-2'>
    <div className="bg-[#5B53FF]  h-2 w-2 md:h-3 md:w-3  rounded-full"></div>
    <h2 className="text-[#DFDFDF] text-xs sm:text-sm font-semibold">active</h2>
  </div>
) : (
  <div className='flex items-center gap-x-2'><div className=" bg-[#9E1010] h-[10px] w-[10px] rounded-full"></div><h2 className="text-[#DFDFDF] text-[14px]  font-semibold">unactive</h2></div>

)}
</div>
  )
}
export default PurpleProducts
