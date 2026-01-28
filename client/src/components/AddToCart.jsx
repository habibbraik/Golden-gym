import  { useState } from 'react'
import { Link } from 'react-router-dom'
// import { FaCheck } from 'react-icons/fa'
import { useCartContext } from '../context/cart_context'
import AmountButtons from './AmountButtons'
const AddToCart = ({ product }) => {
  // add to cart
  const { addToCart } = useCartContext()
  const { id, inventory, flavors,sizes} = product
  // const [mainColor, setMainColor] = useState(flavors[0])
  const [amount, setAmount] = useState(1)

  const increase = () => {
    setAmount((oldAmount) => {
      let tempAmount = oldAmount + 1
      if (tempAmount > inventory) {
        tempAmount = inventory
      }
      return tempAmount
    })
  }
  const decrease = () => {
    setAmount((oldAmount) => {
      let tempAmount = oldAmount - 1
      if (tempAmount < 1) {
        tempAmount = 1
      }
      return tempAmount
    })
  }
  return (
    <div>
      {/* <div className='color'>
        <span>Flavor :</span>
     <div>
          {flavors.map((flavor, index) => {
            return (
              <button
                key={index}

                className={`${
                  mainColor === flavor ? 'color-btn active' : 'color-btn'
                }`}
                onClick={() => setMainColor(flavor )}
              >
                {mainColor === flavor  ? <h2>{flavor}</h2> : null}
              </button>
            )
          })}
        </div>  */}
      {/* </div>
      <div className='colors'>
        <span>size :</span> */}
        {/* <div>
          {colors.map((color, index) => {
            return (
              <button
                key={index}
                style={{ background: color }}
                className={`${
                  mainColor === color ? 'color-btn active' : 'color-btn'
                }`}
                onClick={() => setMainColor(color)}
              >
                {mainColor === color ? <FaCheck /> : null}
              </button>
            )
          })}
        </div> */}
      {/* </div> */}

      <div className='flex justify-between w-[50%] gap-x-4 lg:gap-x-0'>
        <AmountButtons
          increase={increase}
          decrease={decrease}
          amount={amount}
        />

        <Link
          to='/cart'
          className='py-2 md:py-3 rounded-lg bg-[#6FC6D3] font-custom px-4  whitespace-nowrap md:px-6 border-transparent tracking-wider text-black flex justify-center items-center text-sm md:text-base  lg:text-lg font-bold'
          onClick={() => addToCart(id, amount, product,flavors,sizes)}
          // onClick={() => addToCart(id, mainColor, amount, product)}
        >
          Add to cart
        </Link>
      </div>
    </div>
  )
}

export default AddToCart
