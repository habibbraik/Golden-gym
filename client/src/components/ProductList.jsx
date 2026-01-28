import { useEffect} from 'react'
import { useFilterContext } from '../context/filter_context'
import { useProductsContext } from '../context/products_context'
import GridView from './GridView'
const ProductList = () => {
  const { fetchProducts} = useProductsContext()
  const { filtered_productsSupplemts: products,filtered_productsKickboxing:productsKickboxing} = useFilterContext()

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])
  if (products.length < 1) {
    return (
      <h5 className='text-[#6FC6D3] select-none font-custom' style={{ textTransform: 'none' }}>
        Sorry, no products matched your search.
      </h5>
    )
  }
  return <GridView products={products} productsKickboxing={productsKickboxing}  />
}

export default ProductList
