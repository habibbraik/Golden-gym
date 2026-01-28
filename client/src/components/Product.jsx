import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom'
// eslint-disable-next-line react/prop-types
const Product = ({_id,name,price,image,averageRating,subtitle}) => {
  return (

        <div className="flex flex-row md:flex-col ">
        <div>
          <Link to={`/product/${_id}`}>
          <div className=" w-full h-36 md:h-auto    bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl  flex justify-center items-center ">
          <img className="w-full h-full" src={image} />
      {/* <img className="w-full h-full" src="/src/images/Vectorr.svg" alt="" /> */}
      </div>
      </Link>
      </div>
      <div>
      <h5 className="text-[#6FC6D3]   text-lg font-semibold font-custom3">{name}</h5>
      <p className="text-[#B5B5B5] py-1 text-xs font-bold font-custom3">{subtitle}</p>
      <h4 className="text-white text-lg font-semibold font-custom3">{price} DA</h4>
      <div className="flex">
    <div className="flex items-center">  <IoStarSharp className="text-[#6FC6D3]" /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3] h-[15px] w-[15px]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> </div><h3 className="text-white px-3 font-custom">({ averageRating % 1 !== 0 ? averageRating.toFixed(1) : averageRating })</h3>
      </div>
      </div>
    </div>


  )
}

export default Product
