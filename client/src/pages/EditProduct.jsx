import { FormRow, FormRowSelect, Menu, Textarea } from '../components'

import { RiErrorWarningFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { SidebarLive } from '../components'
import { IoStar } from "react-icons/io5";
import { IoIosAdd } from "react-icons/io";
import { TfiWorld } from "react-icons/tfi";
import { FaDirections } from "react-icons/fa";
import { useState,useEffect } from 'react';
import { Form, useLoaderData} from 'react-router-dom'
import { redirect } from 'react-router-dom';
import { BiSolidImage } from "react-icons/bi";
import { toast } from 'react-toastify'
import customFetch from '../utils/customFetch';
export const loader=async({params})=>{
    try {
      const response=await customFetch.get(`products/${params.id}`)
      const{data}=response
      const{product}=data
      return {product};
    } catch (error) {
      toast.error(error?.response?.data?.msg)
      return redirect('/')
    }
}
export const action=async({request,params})=>{
    const formData=await request.formData()
    formData.set('featured', formData.get('featured') === 'on');
    formData.set('status', formData.get('status') === 'on');
    const file=formData.get('avatar')
    formData.append('image', file);
    try{
      const {data}=await customFetch.post('/products/uploadImage',formData)
      formData.set('avatar',data.image)
      await customFetch.patch(`/products/${params.id}`,formData)
      toast.success('products updated successfully')
      return null
    }catch(error){
      toast.error(error?.response?.data?.msg)
      return error
    }
  }
const EditProduct = () => {
const {product}=useLoaderData()
console.log(product)
    const [inputValue, setInputValue] = useState('');
    const [inputValue1, setInputValue1] = useState('');
    const [ingredients,setIngredients] = useState(() => {
      // Load tasks from local storage when the component mounts
      const savedIngredients = localStorage.getItem('ingredients');
      return savedIngredients ? JSON.parse(savedIngredients) : [];
    },)
    const [keywords,setKeywords] = useState(() => {
      // Load tasks from local storage when the component mounts
      const savedKeywords = localStorage.getItem('keywords');
      return savedKeywords ? JSON.parse(savedKeywords) : [];
    },)


    useEffect(() => {
      // Save tasks to local storage whenever the tasks state changes
      localStorage.setItem('ingredients', JSON.stringify(ingredients));
    }, [ingredients]);

    const handleInputChange = (event) => {
      setInputValue(event.target.value);
    };

    useEffect(() => {
      // Save tasks to local storage whenever the tasks state changes
      localStorage.setItem('keywords', JSON.stringify(keywords));
    }, [keywords]);

    const handleInputChange1 = (event) => {
      setInputValue1(event.target.value);
    };

    const handleAddTask = (e) => {
      e.preventDefault()
      if (ingredients.length < 2 && inputValue.trim() !== '') {
        setIngredients([...ingredients, inputValue.trim()]);
        setInputValue('');
      } else {
        toast.error('You can only add up to 2 product ingredients.');
      }
    };
    const handleAddTask1 = (e) => {
      e.preventDefault()
      if (keywords.length < 2 && inputValue1.trim() !== '') {
        setKeywords([...keywords, inputValue1.trim()]);
        setInputValue1('');
      } else {
        toast.error('You can only add up to 2 product key words.');
      }
    };


    const handleRemoveTask = (index) => {
      const updatedTasks =  ingredients.filter((_, i) => i !== index);
      setIngredients(updatedTasks);
    };
    const handleRemoveTask1 = (index) => {
      const updatedKeywords = keywords.filter((_, i) => i !== index);
      setKeywords(updatedKeywords);
    };


  const [isChecked, setIsChecked] = useState(true);
  const [isActive, setIsActive]=useState(true)

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };
  const handleCheckboxChange1 = (event) => {
    setIsActive(event.target.checked);
  };
  return (
      <div className="bg-[#000] select-none ">
      <div className="flex  bg-[#0F0F14] h-full ">

      <SidebarLive/>

      <div className="bg-[#15151C] w-full pl-[20%] h-full">
      <Menu profile  title='Adding new product' />
              <div>
               <div className=" flex flex-col content-center  justify-center  items-center">
               <div className="container mx-auto px-8">
                  <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto px-2 lg:px-2 py- flex justify-between py-4">

                  <Form method='post' encType='multipart/form-data'>
      <div className=" w-full grid grid-cols-3 gap-x-8">
      <div>


                      <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">Product name</h2></label>
                      <FormRow
                        name='name'
                        type="text"
                        defaultValue={product.name}
                        placeholder="product name"
                        className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                       <label htmlFor="description"><h2 className="text-white text-sm font-semibold py-3">Product description</h2></label>
                      <Textarea defaultValue={product.description} id="description" name="description" rows="8" cols="29" placeholder="Write your description here..." className=" focus:outline-none rounded-lg bg-[#0F0F14] text-white  placeholder:text-[#585858] placeholder:text-[13px] p-3 "/>
                         <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">product ingredients</h2></label>
                        <div>
                         <div className="flex flex-col  w-full ">
      <div className="flex mb-4 w-full">
        <input

          type="text"
          value={inputValue }
          onChange={handleInputChange}
          className=" rounded-l-lg focus:outline-none  flex items-center justify-between px-3   bg-[#0F0F14] py-3     placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
          placeholder="product ingredients"
        />
        <button
          onClick={handleAddTask}
          className=" rounded-r-lg focus:outline-none flex items-center justify-end px-3   bg-[#0F0F14] py-3    w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
        >
            <div className='flex justify-center items-center'><button onClick={() => handleRemoveTask(index)} >
            <IoIosAdd className="text-3xl text-[#9D9D9D]" />
            </button></div>
        </button>
      </div>
      <ul className="list-disc">

      </ul>
    </div>

                      <div
                      id='id'
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="product name"
                        className=" rounded-lg focus:outline-none flex items-center justify-between px-3   bg-[#0F0F14] py-3    w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
                      >
                        <div className="flex gap-x-4">
                        {ingredients.map((task, index) => (


          <div key={index} className="btn flex justify-center bg-[#9D9D9D] border-transparent  w-fit items-center"><button><h1 className="text-xs">{task}</h1></button> <button onClick={() => handleRemoveTask(index)}>
       <IoClose  className='text-black font-semibold'/>
        </button></div>
        ))}
                    </div>   <div><div className="py-4 text-[#0F0F14]" /></div>

                      </div>
</div>
<FormRow name='ingredients'  defaultValue={product.ingredients} className='bg-transparent text-transparent border-transparent'/>
                      <div>
                      <h2 className="text-white  text-sm font-semibold py-3">Product directions</h2>
                      <div className="bg-[#0F0F14] flex justify-center px-4 items-center rounded-lg ">
                       <label htmlFor="id"><FaDirections className="text-[#9D9D9D] text-2xl " />  </label>
                      <FormRow
                      id='id'
                      name='directions'
                      defaultValue={product.directions}
                        type="text"
                        placeholder="directions"
                        className="focus:outline-none  py-3 px-5  bg-[#0F0F14]  w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
            </div>
            </div>
                         <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">Product warnings</h2></label>
                     <div className='bg-[#0F0F14] flex justify-center items-center rounded-lg'>
                     <RiErrorWarningFill className='text-[#9D9D9D] text-2xl' />
                    <FormRow
                      id='id'
                        type="text"
                        defaultValue={product.warnings}
                        name="warnings"
                        placeholder="warnings"
                        className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                     </div>
                    </div>
                    <div >

                      <label htmlFor="id"><h2 className="text-white  py-3 text-sm font-semibold">Product price</h2></label>

                      <FormRow
                      id='id'
                        type="number"
                        name="price"
                        defaultValue={product.price}
                        placeholder="500.00 da"
                        className="rounded-lg focus:outline-none  bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                      <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">stock</h2></label>

                   <FormRow
                   id='id'
                     type="number"
                     name="inventory"
                     defaultValue={product.inventory}
                     placeholder="500.00 da"
                     className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                   />
                     <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">size</h2></label>
                   <FormRow
                     type="number"
                     name="size"
                     defaultValue={product.sizes}
                     placeholder="1.00 kg"
                     className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                   />
                     <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">Product key words</h2></label>

                        <div>
                         <div className="flex flex-col w-full">
      <div className="flex mb-4">
        <input
          type="text"
          value={inputValue1}
          onChange={handleInputChange1}
          className=" rounded-l-lg focus:outline-none  flex items-center justify-between px-3   bg-[#0F0F14] py-3     placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
          placeholder="Product key words"
        />
        <button
          onClick={handleAddTask1}
          className=" rounded-r-lg focus:outline-none flex items-center justify-end  px-3   bg-[#0F0F14] py-3    w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
        >
            <div className='flex justify-center items-center'><button onClick={() => handleRemoveTask1(index)} >
            <IoIosAdd className="text-3xl text-[#9D9D9D]" />
            </button></div>
        </button>
      </div>
      <ul className="list-disc">

      </ul>
    </div>

                      <div
                      id='id'
                        type="text"
                        placeholder="product name"
                        className=" rounded-lg focus:outline-none flex items-center justify-between px-3   bg-[#0F0F14] py-3    w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
                      >
                        <div className="flex gap-x-4">
                        {keywords.map((task, index) => (

          <div key={index} className="btn flex justify-center bg-[#9D9D9D] border-transparent  w-fit items-center"><button><h1 className="text-xs">{task}</h1></button> <button onClick={() => handleRemoveTask1(index)}>
       <IoClose  className='text-black font-semibold'/>
        </button></div>
        ))}
                    </div>   <div><div className="py-4 text-[#0F0F14]" /></div>

                      </div>
</div>


                     <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">Product category</h2></label>

                   <FormRowSelect
                   id='id'
                   list={['Pre-workout', 'Post-workout', 'Creatine','Proteine']}
                     type="select"
                     name='category'
                     defaultValue={product.category}
                     className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5 w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                   />


                    </div>
                    <div >

     <div className='flex flex-col justify-between h-full pt-4'>
           <div className="bg-[#0F0F14] rounded-[8px] pt-2 pb-10 select-none">
      <div className="flex items-center justify-center py-2">
      <label
          htmlFor="avatar"
          className="flex flex-col items-center w-[80%] py-6 bg-[#F0F0F0] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50"
        >
    <input type="file"  id="avatar" name='avatar'  className="hidden"  accept='image/*'

  />

           <BiSolidImage className='text-[#0f0f14] text-8xl' />


        </label>

      </div>
      <div className="px-6 py-4">
        <h1 className="text-sm font-semibold text-white">Add Product image</h1>
      </div>
    </div>
    <div className="bg-[#0F0F14] rounded-[8px] pt-2 pb-10 select-none relative">
      <div className="flex items-center justify-center py-2">
      <label
          htmlFor="avatar"
          className="flex flex-col items-center w-[80%] py-6 bg-[#F0F0F0] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50"
        >
    <input type="file"  id="avatar" name='avatar'  className="hidden" accept='image/*'

  />

           <BiSolidImage className='text-[#0f0f14] text-7xl absolute top-5 left-[47%]' />
          <div className='pr-8'> <BiSolidImage className='text-[#0f0f14] text-8xl ' /></div>


        </label>

      </div>
      <div className="px-6 py-4">
        <h1 className="text-sm font-semibold text-white">Add Product gallery</h1>
      </div>
    </div>


    <div className="flex flex-col gap-y-4">
        <div className="flex justify-between">        <div className="flex items-center gap-x-2 py-2">
        <IoStar className="text-white text-2xl" />
            <p className="text-white text-sm font-semibold">  Featured product </p>

        </div>
        <label className="label cursor-pointer ">
    <input type="checkbox"  name='featured' defaultValue={product.featured} checked={isChecked} onChange={handleCheckboxChange} className={`toggle ${isChecked ? 'bg-[#5B53FF] hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  </label>
  </div>
<div className="flex justify-between ">
        <div className="flex items-center gap-x-2 py-2">
        <TfiWorld className="text-white text-2xl" />
            <p className="text-white text-sm font-semibold">Active status:</p></div>
            <label className="label cursor-pointer ">

    <input type="checkbox"  name='status'  defaultValue={product.status} checked={isActive} onChange={handleCheckboxChange1} className={`toggle ${isActive ? 'bg-[#5B53FF] hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  </label>
          </div>
            <div className="pt-4 w-full">
      <button type='submit' className='w-full'><div className="btn bg-[#5B53FF] w-full flex items-center border-transparent justify-center py-3"><h1 className="text-white text-sm font-semibold">Save changes</h1></div></button >
    </div>
    {/* <TodoList/> */}
    </div>
    </div>
                    </div>

               </div>
               </Form>
               </div>
               </div>
              </div>
            </div>
    </div>

  </div>

  </div>

  )
}

export default EditProduct
