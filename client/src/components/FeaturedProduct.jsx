import { IoStarSharp } from "react-icons/io5";
import {Link} from 'react-router-dom'
const FeaturedProduct = ({_id,name,subtitle,price,averageRating}) => {
  return (
    <div className="   ">
    <div className="max-w-md  sm:max-w-xl lg:max-w-6xl mx-auto  lg:px-8 flex-col items-center justify-center py-4">
    <div className="flex flex-row  lg:flex-col ">
    <div>
      <Link to={`/product/${_id}`}>
      <div className=" w-full   bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl  flex justify-center items-center ">
  {/* <img className="w-12" src={image} alt={name} /> */}
  <img className="w-full h-40 lg:h-full" src="/src/images/Vectorr.svg" alt="" />
  </div>
  </Link>
  </div>
  <div>
  <h5 className="text-[#6FC6D3] text-lg font-semibold">{name}</h5>
  <p className="text-[#B5B5B5] py-1 text-xs font-bold">{subtitle}</p>
  <h4 className="text-white text-lg font-semibold">{price} DA</h4>
  <div className="flex">
<div className="flex items-center">  <IoStarSharp className="text-[#6FC6D3]" /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> <IoStarSharp className="text-[#6FC6D3] h-[15px] w-[15px]"  /> <IoStarSharp className="text-[#6FC6D3]"  /> </div><h3 className="text-white px-3">({averageRating})</h3> 
  </div>
  </div>
</div>
</div>
</div>

  )
}

export default FeaturedProduct
