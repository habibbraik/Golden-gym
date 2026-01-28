import { useFilterContext } from '../context/filter_context'
import {useGlobalState} from '../context/state'
const Sort = () => {
  const{state,setState}=useGlobalState()
  const {
    // filtered_products: products,
    sort,
    updateSort,
  } = useFilterContext()
  return (
    <div>
    <div className="  max-w-xl  sm:max-w-xl lg:max-w-6xl md:max-w-xl select-none   ">
      <div className='flex flex-col  md:flex-row lg:items-center justify-between py-8 '>

      {/* <p>{products.length} products found</p> */}
      <div className='flex items-center gap-x-2 lg:gap-x-8'>
      <h3 className='text-[1.5rem] lg:text-[2.5rem]  font-bold font-custom whitespace-nowrap tracking-tight text-white'>{state?'Supplements store':'Kickboxing Equipment'}</h3>
     <button onClick={()=>setState()}><p className='w text-[#6D6D6D] whitespace-nowrap text-xs  lg:text-base font-custom pt-2 font-semibold'>{state?'Kickboxing equipment':'Supplements'} </p></button>
      </div>
      <br className='md:hidden'/>
      <hr className='hidden md:block' />
      <div className='bg-[#393939C9] flex items-center w-fit p-2 lg:p-3 gap-x-4 rounded-md select-none'>
        <label htmlFor='sort' className='text-[#818181] text-[0.5rem] md:text-xs  lg:text-sm  font-custom whitespace-nowrap'><h2>sort by</h2></label>
        <select
          name='sort'
          id='sort'
          value={sort}
          onChange={updateSort}
          className=' bg-transparent text-[#818181] font-custom cursor-pointer md:text-xs  text-[0.5rem] lg:text-sm focus:outline-none'
        >
          <option value='price-lowest'>price (lowest)</option>
          <option value='price-highest'>price (highest)</option>
          <option value='name-a'>name (a - z)</option>
          <option value='name-z'>name (z - a)</option>
        </select>
        </div>
        </div>
      </div>
      </div>
  )
}



export default Sort
