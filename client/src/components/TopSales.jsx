import { useProductsContext } from '../context/products_context'
import { useGlobalState } from '../context/state'
import Error from './Error'
import Loading from './Loading'
import ProductTopSale from './ProductTopSale'
import ProductTopSale1 from './ProductTopSale1'

const TopSales = () => {
const {
    products_loading: loading,
    products_error: error,
    topSales_productsSupplemts:TopSales,
    topSales_productsKickboxing:TopSales1,
} = useProductsContext()
const{state}=useGlobalState()
      if (loading) {
        return <Loading />
      }
      if (error) {
        return <Error />
      }
      return (
        <div>
          <div>
            <h2 className='text-white font-bold text-2xl lg:text-3xl font-custom py-8'>Top Sales</h2>
          </div>
          {state?<div className='w-[20%] lg:w-[20%]  grid grid-cols-1 md:w-full gap-y-4'>
            {TopSales.slice(0, 3).map((product) => {
              return <ProductTopSale key={product._id} {...product} />
            })}
          </div>:<div className='w-[20%] lg:w-[20%]  md:w-full  grid grid-cols-1 gap-y-4'>
            {TopSales1.slice(0, 3).map((product) => {
              return <ProductTopSale1 key={product._id} {...product} />
            })}
          </div>}
        </div>
      )
    }

export default TopSales

