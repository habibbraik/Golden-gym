import Product from './Product'
import ProductKickboxing from './ProductKickboxing'
import {useGlobalState} from '../context/state'
const GridView = ({ products , productsKickboxing }) => {
  let productss=products.slice(0,12)

  let productsKickboxingg =productsKickboxing.slice(0,12)


  const{state}=useGlobalState()
  return (
    <>
    <div className='relative  pb-32 '>
    <div className={`${state?'translate-x-[0%]':'translate-x-[105%]'} transition-all duration-[2s] ease-in-out`}>
    <h5 className='text-[#6fc6d3] text-base lg:text-xl font-semibold font-custom py-8'>{productss.length} product{ productss.length >1 && 's' } found</h5>
      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 '>
        {productss.map((product) => {
          return <Product key={product._id} {...product} />
        })}
      </div>
      </div>
       <div className={`top-0 ${state ?'translate-y-[150%] opacity-0':'translate-y-[0%]'} absolute transition-all duration-[2s] ease-in-out`}>
    <h5 className='text-[#6fc6d3] text-base md:text-xl font-semibold py-8 font-custom'>{productsKickboxingg.length} product{ productsKickboxing.length >1 && 's' } found</h5>
      <div className='grid grid-cols-1  md:grid-cols-3 lg:grid-cols-4 gap-8 '>
        {productsKickboxingg.map((product) => {
          return <ProductKickboxing key={product._id} {...product} />
        })}
      </div>
      </div>
      </div>
    </>
  )
}

export default GridView




// [
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":1500,"category":"Pre-workout","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":true,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-02-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":true},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":2500,"category":"Post-workout","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":false,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-03-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":3500,"category":"Proteine","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":true,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-04-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":4500,"category":"Creatine","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":false,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-05-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":5500,"category":"Post-workout","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":true,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-06-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":6500,"category":"Pre-workout","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":false,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-07-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":true},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":7500,"category":"Proteine","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":true,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-08-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":8500,"category":"Pre-workout","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":false,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-09-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":true},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":9500,"category":"Creatine","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":false,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-10-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":false},
//   {"name":"BOXING GLOVES","subtitle":"High quality black goves","price":11500,"category":"Proteine","description":"With its meticulously crafted blend of ingredients, ZOA+ Powder caters to the evolving needs of today's discerning athletes, providing a powerful combination of nitric oxide and training support, natural caffeine, and electrolytes, while promoting focus for a maximum performance workout.","image":"https://res.cloudinary.com/dhmdq9egn/image/upload/v1722011838/file__upload/tmp-4-1722011829537_k45ohf.svg","featured":true,"ingredients":"ingredients","directions":"directions","warnings":"warnings","createdAt":"2025-11-21T05:31:22Z","type":"KickboxingEquipment","freeShipping":true}

// ]
