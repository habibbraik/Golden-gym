import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom'
import { useGlobalState } from "../context/state";
const ProductTopSale = ({_id,name,price,averageRating,subtitle,image}) => {
  const{state}=useGlobalState()
  return (
    <div className="flex  md:flex-col lg:flex-row  justify-between items-center">
    <div className="md:w-full lg:w-fit">
      <Link to={`/product/${_id}`}>
      {/* <div className=" w-full   bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-xl  flex justify-center items-center ">
  {/* <img className="w-12" src={image} alt={name} /> */}
  {/* <img className="w-full" src="/src/images/Vectorr.svg" alt="" /> */}
  {/* </div> * */}
  <div className="bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25% p-4 h-full w-32 md:w-full lg:w-32  rounded-xl  flex justify-center items-center ">

              {/* {state?<img className="w-full " src="/src/images/Vectorr.svg" alt="" />:<img className="w-full " src="/src/images/images-removebg-preview 1.svg" alt="" />} */}
              {state?<img className="w-full " src={image} />:<img className="w-full " src={image} />}
             </div>
  </Link>
  </div>
  <div  className="">
  <h5 className="text-[#6FC6D3] text-sm font-semibold w-max  font-custom3">{name}</h5>
  <p className="text-[#B5B5B5]  text-[10px] font-semibold font-custom3">{subtitle}</p>
  <h4 className="text-white text-sm font-custom3 ">{price} DA</h4>
  <div className="flex">
<div className="flex items-center">  <IoStarSharp className="text-[#6FC6D3] text-sm " /> <IoStarSharp className="text-[#6FC6D3] text-sm"  /> <IoStarSharp className="text-[#6FC6D3] text-sm"  /> <IoStarSharp className="text-[#6FC6D3] text-sm"  /> <IoStarSharp className="text-[#6FC6D3] text-sm"  /> </div>
  </div>
  </div>
</div>
  )
}

export default ProductTopSale
