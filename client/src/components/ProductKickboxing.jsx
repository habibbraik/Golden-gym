import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom'
// eslint-disable-next-line react/prop-types
const ProductKickboxing = ({_id,name,price,image,averageRating,subtitle}) => {
  return (
    // <div className="relative bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl w-fit flex justify-center items-center ">
    // <div className='bg-[#6FC6D3] absolute flex items-center justify-center h-5 w-5 rounded-full -bottom-[5%] -right-[5%]'><h1 className='text-black text-xs font-semibold'>1</h1></div>
    //     <img src="/src/images/Vectorr.svg" alt="" />

    //  </div>

        <div className="flex flex-row md:flex-col ">
        <div>
          <Link to={`/product/${_id}`}>
          <div className=" w-full h-36 md:h-auto   bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl  flex justify-center items-center ">
          {/* <img className="w-full h-full" src={avatar} /> */}
      <img className="w-full h-full" src={image} alt="" />
      </div>
      </Link>
      </div>
      <div>
      <h5 className="text-[#6FC6D3] text-lg font-semibold font-custom3">{name}</h5>
      <p className="text-[#B5B5B5] py-1 text-xs font-bold font-custom3">{subtitle}</p>
      <h4 className="text-white text-lg font-semibold font-custom3">{price} DA</h4>
      <div className="flex">
    <div className="flex items-center">  <IoStarSharp className="text-[#6FC6D3]" /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3] h-[15px] w-[15px]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> </div><h3 className="text-white px-3 font-custom3">({ averageRating % 1 !== 0 ? averageRating.toFixed(1) : averageRating })</h3>
      </div>
      </div>
    </div>


  )
}

export default ProductKickboxing
