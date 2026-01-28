import { Filters, Footer2, ProductList, Sort} from '../components'

const ProductsPage = () => {
  return (
    <div className='bg-black'>
    <main className='container px-0 max-w-7xl '>
      <div className=' pt-[3.8rem] md:pt-[5.8rem] bg-black overflow-hidden px-4 '>
        <div className='flex flex-col md:flex-row justify-between  relative gap-x-4 w-full'>

        <div className='w-full md:w-[25%]  stickyy  h-fit  ' >

          <Filters  />

          </div>
          <div className='w-[100%] md:w-[75%]  ' >
          <Sort  />
            <ProductList  />
          </div>

        </div>

      </div>

    </main>
      <div className='bg-black 3xl:py-2'>

      <Footer2/>
      </div>
      </div>

  )
}
export default ProductsPage

