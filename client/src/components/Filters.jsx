import TopSales from './TopSales'
import { useFilterContext } from '../context/filter_context'
import { IoSearchSharp } from "react-icons/io5";
import { Link } from 'react-router-dom'
import { getUniqueValues} from '../utils/helpers'
const Filters = () => {
  const {
    filters: {
      text,
      category,
      min_price,
      price,
      max_price,
      shipping,
    },
    updateFilters,
    all_productsSupplemts,
    // updateFilterss,
    clearFilters,
  } = useFilterContext()

const categories = getUniqueValues(all_productsSupplemts, 'category')
  return (
   <div className='pb-10 md:pb-40 '>
<div className="max-w-xl  sm:max-w-xl lg:max-w-6xl py-4 mx-auto md:max-w-xl select-none lg:pr-4 md:border-b-[1px] md:border-r-[1px] border-b-[#DAD7D733] border-r-[#DAD7D733]">      <div className=' '>
        <form onSubmit={(e) => e.preventDefault()}>
          {/* search input */}
          <div className='flex flex-col'>
            <div>
          <div className='py-8'>
          <div className='flex items-center bg-[#0F0F14] py-2 px-5  rounded-3xl  overflow-hidden  bg-[#0F0F14] rounded-full'>
            <label htmlFor="id">
          <IoSearchSharp className='text-xl text-[#585858]' /></label>
            <input
            id='id'
              type='text'
              name='text'
              value={text}
              placeholder='Search for product'

              onChange={updateFilters}
              className='bg-[#0F0F14] placeholder:text-[#585858]  px-4 placeholder:text-[13px] text-white focus:border-transparent focus:outline-none'
            />
            </div>
          </div>


</div>
          {/* price */}
          <div className='form-control'>
            <h5 className='text-white text-2xl  lg:text-3xl font-bold  font-custom'>Filter by price</h5>
            <div className='py-4'>
            <p className='text-[#6FC6D3] font-semibold text-xl mx-auto w-max py-4 font-custom'>
  {price === -Infinity ? 0 : price}
</p>

            <input
              type='range'
              name='price'
              onChange={updateFilters}
              min={min_price}
              max={max_price}
              value={price}
              className=" range "
            /></div>


            <div className='flex justify-between py-4'>
             <div className='border-2 border-[#6FC6D3] rounded-lg font-custom'> <p className='text-[#6FC6D3] md:py-1 lg:py-2  py-2 text-base md:text-ms lg:text-base   font-semibold px-3'>{<span className='text-[#6FC6D3] font-semibold text-xl md:text-sm lg:text-xl mx-auto w-max py-4   md:py-2 lg:py-4 font-custom'>
  {min_price === Infinity ? 0 : min_price}
</span>
} da</p></div>
             <div className='border-2 border-[#6FC6D3] flex items-center rounded-lg font-custom'><p className='text-[#6FC6D3] py-2 md:py-1 lg:py-2 text-base md:text-sm lg:text-base font-semibold px-3'>{<span className='text-[#6FC6D3] font-semibold text-xl md:text-sm lg:text-xl mx-auto w-max md:py-2 lg:py-4 py-4 font-custom'>
  {max_price === -Infinity ?  0: max_price}
</span>
} da</p></div>
            </div>
          </div>
          {/* end of price */}
          {/* end of search input */}
          {/* category */}
          <div className='form-control py-4'>
            <h5 className='text-white font-bold text-2xl  lg:text-3xl font-custom'>Categories</h5>
            <div className='py-4 flex flex-col gap-y-2'>
              {categories.map((c, index) => {

                return (
                  <Link
                    key={index}
                    onClick={() => updateFilters({ target: { name: 'category', value: c.toLowerCase() } })}
                    type='button'
                    style={{color:'text-white'}}
                    name='category'
                    className={`text-[#B5B5B5] text-xl font-custom font-bold ${
                      category === c.toLowerCase() ? 'active ' : null
                    }`}
                  >
                   {c}
                  </Link>
                )

              })}

            </div>
          </div>
          {/* end of category */}
          {/* TopSales */}

          <TopSales/>

          {/* end of TopSales */}
          <br/><br/>

          {/* shipping */}
          <div className='flex items-center justify-between w-full'>
            <label htmlFor='shipping' className='text-white text-xl font-semibold font-custom'>free shipping</label>
            <input
              type='checkbox'
              name='shipping'
              id='shipping'
              className='check1'
              checked={shipping}
              onChange={updateFilters}
            />
          </div>
          {/* end of  shipping */}

          <br/>
          </div>
        </form>
        <div className='pt-8'>
        <button type='button' className='btn w-full border-transparent  focus:border-transparent' style={{ background: 'rgba(111, 198, 211, 0.14)' }} onClick={clearFilters}>
          <h2 className='text-white  text-md tracking-wider font-custom '>Filters</h2>
        </button>

      </div></div>
      </div>
      </div>



  )
}
export default Filters





















