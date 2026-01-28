  import { useEffect } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { MdModeEdit } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { PurpleProducts } from "../components";
import { Link} from 'react-router-dom';
import { SidebarLive } from '../components';
import { useProductsContext } from "../context/products_context";
import { useState } from "react";
import customFetch from "../utils/customFetch";
import {Loading3} from "../components";
import { toast } from "react-toastify";

const Products = () => {
  const [IsEdit, SetIsEdit] = useState(false);
  const { productsSupplemts,fetchProducts } = useProductsContext();
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  useEffect(()=>{
    fetchProducts()
  },[productsSupplemts])
  if (!productsSupplemts) {
 return <Loading3/>// Render loading indicator while user data is being fetched
  }
  const handleProductSelection = (productId, isChecked) => {
    setSelectedProductIds(prevState =>
      isChecked ? [...prevState, productId] : prevState.filter(id => id !== productId)
    );
  };

  const getDynamicLink = () => {
    return IsEdit
      ? `/dashboard/products/${selectedProductIds.join(',')}`
      : '/dashboard/add-Products';
  };

  const removeProduct = async () => {
    try {
      if (selectedProductIds.length === 0) {
        toast.error('Please select at least one product to remove.');
        return;
      }

      for (const id of selectedProductIds) {
        await customFetch.delete(`products/${id}`);
      }

      toast.success('Product(s) removed successfully');
      setSelectedProductIds([]);
      fetchProducts()
    } catch (error) {
      toast.error(error?.response?.data?.msg || 'An error occurred');
    }
  };


  return (
    <div className="2xl:container 2xl:px-0 ">
      <div className="flex bg-[#0F0F14]    relative justify-between w-full ">
        <div className="hidden lg:block">
        <SidebarLive />
        </div>
        <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full">
          <div className="px-4 md:px-6 py-6">
            <div className="flex justify-between ">
              <div className="flex justify-between items-center">
                <h1 className="text-white text-xl xs:text-2xl md:text-[2rem] font-semibold">Products list</h1>
              </div>
              <div className="flex">
                <div className="px-3">
                  <IoMdNotifications className='text-2xl md:text-3xl text-white' />
                </div>
                <CgProfile className="text-2xl md:text-3xl text-[#5B53FF]" />
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="container md:mx-auto md:px-4 shadowq">
              <div className=" lg:max-w-6xl md:mx-auto hidden   xs:gap-x-0 flex justify-between py-4  ">


              </div>
              <div className=" lg:max-w-6xl mx-auto flex gap-x-4  justify-between py-4">
              <div className="flex  items-center bg-[#0F0F14] py-1 xs:py-2 h-fit px-3 xs:px-5 rounded-full   w-[40%] md:w-[40vh] overflow-hidden">
                <label htmlFor="id"><IoSearchSharp className="text-sm md:text-xl text-[#585858]" /></label>
                <input
                  id='id'
                  type="text"
                  placeholder="Search for name,email .."
                  className="px-2 focus:outline-none bg-[#0F0F14] font-sans w-full placeholder:text-[#585858] placeholder:xs:text-sm placeholder:text-xs   font-sans  font-[400] text-white"
                />
              </div>
              <div className="flex justify-between items-center  flex-grow xs:flex-grow-0  gap-x-2 sm:gap-x-4 md:gap-x-8">
                <div className="bg-[#5B53FF] flex items-center justify-center py-1 h-fit  px-4 xs:py-2 xs:px-7 rounded-3xl">
                <Link to={getDynamicLink()}>
                      <p className="text-white text-xs md:text-sm whitespace-nowrap ">{IsEdit ? 'Edit' : 'Add product'}</p>

                    </Link>
                </div>
                <button onClick={removeProduct} >  <div className="border-[1px] px-3 py-1 h-fit whitespace-nowrap  xs:py-2 border-[#5B53FF] flex items-center justify-center xs:px-4 rounded-3xl">
                 <h2 className="text-[#5B53FF] text-xs md:text-sm whitespace-nowrap">Remove <span className="hidden md:inline-block">product</span></h2>
                </div></button>
                <div className="flex justify-center items-center">
                <Link onClick={() => SetIsEdit(!IsEdit)}>
                      <MdModeEdit className="text-xl md:text-2xl text-white" />
                    </Link>
                </div>
                <div className=' justify-center hidden xs:flex items-center'>
                  <img className="  hidden sm:block  sm:h-5 md:h-6" src="/src/images/Filter.svg" alt="Filter" />
                </div>
              </div>
            </div>
            </div>
          </div>
          <div className="min-h-[72.2vh]">
            <div className="flex flex-col content-center justify-center items-center">
              <div className="colorr w-full justify-between flex items-center py-3 px-4 md:px-12">
                <div className="md:w-[calc(100%/8)]"><h2 className="font-semibold text-white text-xs xs:text-sm">ID</h2></div>
                <div className="md:w-[calc(100%/7)]"><h2 className='text-white  text-xs xs:text-sm font-semibold'>Item</h2></div>
                <div className="md:w-[calc(100%/6)] md:pr-4 flex justify-end"><h2 className='text-white text-xs xs:text-sm font-semibold'>Category</h2></div>
                <div className="md:w-[calc(100%/7)] md:px-6 flex justify-end"><h2 className='text-white text-xs xs:text-sm font-semibold'>Price</h2></div>
                <div className="md:w-[calc(100%/7)] flex justify-end md:pr-6"><h2 className='text-white text-xs xs:text-sm font-semibold'>Stock</h2></div>
                <div className="md:w-[calc(100%/7)] flex justify-center"><h2 className='text-white text-xs xs:text-sm font-semibold'>Sales</h2></div>
                <div className="md:w-[calc(100%/8)] flex justify-center"><h2 className='text-white text-xs xs:text-sm font-semibold'>Status</h2></div>
              </div>
              {productsSupplemts.map((product) => {
                return (
                  <PurpleProducts
                    key={product._id}
                    {...product}
                    onProductSelection={handleProductSelection}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
