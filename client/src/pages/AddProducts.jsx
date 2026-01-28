import { FormRow, FormRowSelect, Menu, Textarea } from '../components'
import { useNavigation } from 'react-router-dom';
import { RiErrorWarningFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { SidebarLive } from '../components'
import { IoStar } from "react-icons/io5";
import { IoIosAdd } from "react-icons/io";
import { TfiWorld } from "react-icons/tfi";
import { FaDirections } from "react-icons/fa";
import { useState,useEffect } from 'react';
import { Form} from 'react-router-dom'
import { BiSolidImage } from "react-icons/bi";
import { toast } from 'react-toastify'
import customFetch from '../utils/customFetch';
export const action=async({request})=>{
    const formData=await request.formData()
    formData.set('featured', formData.get('featured') === 'on');
    formData.set('status', formData.get('status') === 'on');
    const file=formData.get('image')
    if( file && file.size>1000000 ){
        toast.error('Image size too large')
        return null
      }
    try{
      const {data}=await customFetch.post('/products/uploadImage',formData)
      formData.set('image',data.image)
      await customFetch.post('/products',formData)
      toast.success('products added successfully')
      return null
    }catch(error){
      toast.error(error?.response?.data?.msg)
      return error
    }
  }
const AddProducts = () => {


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
  console.log(isActive)
  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };
  const handleCheckboxChange1 = (event) => {
    setIsActive(event.target.checked);
  };
  const navigation=useNavigation()
    const isSubmitting=navigation.state === 'submitting'
  return (
      <div className="2xl:container 2xl:px-0">
      <div className="flex bg-[#0F0F14]    relative justify-between w-full">
<div className='hidden lg:block'>
      <SidebarLive/>
      </div>
      <div className="bg-[#15151C]  w-full lg:w-[80%]  min-h-[100vh] 2xl:pl-0 h-full">
      <Menu title='Adding new product' />
              <div>
               <div className=" flex flex-col content-center  w-full justify-center  items-center">
               <div className="container px-8 py-8 lg:px-4 w-full">
                  <div className="lg:max-w-6xl  lg:px-2     lg:py-8 ">

                  <Form method='post' encType='multipart/form-data'>
      <div className=" grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 2xl:gap-x-4">
      <div>

                      <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">Product name</h2></label>
                      <FormRow
                        name='name'
                        type="text"
                        defaultValue=''
                        placeholder="product name"
                        className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                       <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">Product subtitle</h2></label>
                      <FormRow
                        name='subtitle'
                        type="text"
                        defaultValue=''
                        placeholder="Product subtitle"
                        className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                       <label htmlFor="description"><h2 className="text-white text-sm font-semibold py-3">Product description</h2></label>
                      <Textarea id="description" name="description" rows="8" cols="29" placeholder="Write your description here..." className=" focus:outline-none rounded-lg bg-[#0F0F14] text-white  placeholder:text-[#585858] w-full placeholder:text-[13px] p-3 "/>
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
                        className=" rounded-lg focus:outline-none flex   items-center  md:justify-between px-3   bg-[#0F0F14] py-3    w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
                      >
                        <div className="flex gap-x-4">
                        {ingredients.map((task, index) => (
  <div key={index} className="btn flex justify-center bg-[#9D9D9D] border-transparent w-fit items-center">
    <button>
      <h1 className="text-xs">{task}</h1>
    </button>
    <button onClick={() => handleRemoveTask(index)}>
      <IoClose className='text-black font-semibold' />
    </button>
  </div>
))}

                    </div>   <div><div className="py-4 text-[#0F0F14]" /></div>

                      </div>
</div>
<FormRow name='ingredients'  defaultValue={ingredients} className='bg-transparent text-transparent border-transparent'/>
                      <div>
                      <h2 className="text-white  text-sm font-semibold py-3">Product directions</h2>
                      <div className="bg-[#0F0F14] flex lg:justify-center px-4 items-center rounded-lg ">
                       <label htmlFor="id"><FaDirections className="text-[#9D9D9D] text-2xl " />  </label>
                      <FormRow
                      id='id'
                      name='directions'
                      defaultValue=''
                        type="text"
                        placeholder="directions"
                        className="focus:outline-none  py-3 px-5  bg-[#0F0F14]  w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
            </div>
            </div>
                         <label htmlFor="id"><h2 className="text-white  text-sm font-semibold py-3">Product warnings</h2></label>
                     <div className='bg-[#0F0F14] px-4 flex lg:justify-center items-center rounded-lg'>
                     <RiErrorWarningFill className='text-[#9D9D9D] text-2xl' />
                    <FormRow
                      id='id'
                        type="text"
                        defaultValue=''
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
                        placeholder="500.00 da"
                        className="rounded-lg focus:outline-none  bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                      />
                      <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">stock</h2></label>

                   <FormRow
                   id='id'
                     type="number"
                     name="inventory"
                     placeholder="500.00 da"
                     className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5   w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                   />
                     <label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">size</h2></label>

                   <FormRow
                   id='id'
                     type="number"
                     name="size"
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
          className=" rounded-l-lg  focus:outline-none  flex items-center justify-between px-3   bg-[#0F0F14] py-3     placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white"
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
  <div key={index} className="btn flex justify-center bg-[#9D9D9D] border-transparent w-fit items-center">
    <button>
      <h1 className="text-xs">{task}</h1>
    </button>
    <button onClick={() => handleRemoveTask1(index)}>
      <IoClose className='text-black font-semibold' />
    </button>
  </div>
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
                     defaultValue="workout"
                     className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5 w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
                   />

<label htmlFor="id"><h2 className="text-white py-3 text-sm font-semibold">Product type</h2></label>

<FormRowSelect
id='id'
list={['Supplemts','KickboxingEquipment']}
  type="select"
  name='type'
  defaultValue="Supplemts"
  className="rounded-lg focus:outline-none bg-[#0F0F14] py-3 px-5 w-full placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white "
/>


                    </div>
                    <div  className='md:col-span-2 lg:col-span-1  py-8 py-0 lg:py-0  '>

     <div className='flex flex-col  md:flex-row lg:flex-col w-full  gap-x-4 gap-y-8 md:gap-y-8 justify-between  h-full pt-4'>
           <div className="bg-[#0F0F14] rounded-[8px]   w-full xs:w-max   px-6  lg:px-12  xs:mx-auto md:mx-0 pt-2 h-fit pb-10 md:pb-6 lg:pb-10 select-none">
      <div className="flex items-center justify-center  py-2 ">
      <label
          htmlFor="image"
          className="flex flex-col items-center  md:w-[10rem] lg:w-[12rem]  flex-shrink-0 py-6 bg-[#F0F0F0] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 w-full xs:w-[16rem]"
        >
    <input type="file"  id="image" name="image"  className="hidden" accept='image/*'

  />

           <BiSolidImage className='text-[#0f0f14] text-8xl' />


        </label>

      </div>
      <div className="md:px-6 py-4 flex flex-shrink-0 justify-center ">
        <h1 className="text-sm font-semibold text-white  flex flex-shrink-0">Add Product image</h1>
      </div>
    </div>
    <div className="bg-[#0F0F14] w rounded-[8px] pt-2 w-full  h-fit pb-10 xs:mx-auto xs:w-max md:pb-6 lg:pb-10 select-none relative  md:mx-0 px-6  lg:px-12">
      <div className="flex items-center justify-center py-2">
      <label
          htmlFor="image"
          className="flex flex-col items-center w-full md:w-[10rem] lg:w-[12rem]  w-full xs:w-[16rem] flex-shrink-0 py-6 bg-[#F0F0F0] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50"
        >
    <input type="file"  id="image" name='image'  className="hidden" accept='image/*'

  />

           <BiSolidImage className='text-[#0f0f14] text-7xl absolute top-5 left-[47%]' />
          <div className='pr-8'> <BiSolidImage className='text-[#0f0f14] text-8xl ' /></div>


        </label>

      </div>
      <div className=" py-4 w-[12rem] flex items-center flex-shrink-0">
        <h1 className="text-sm font-semibold text-white flex-shrink-0">Add Product gallery</h1>
      </div>
    </div>


    <div className="flex flex-col gap-y-4 md:w-[35%] lg:w-full">
        <div className="flex justify-between">        <div className="flex items-center gap-x-2 py-2">
        <IoStar className="text-white text-2xl" />
            <p className="text-white text-sm font-semibold">  Featured product </p>

        </div>
        <label className="label cursor-pointer ">
    <input type="checkbox"  name='featured' checked={isChecked} onChange={handleCheckboxChange} className={`toggle ${isChecked ? 'bg-[#5B53FF] hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  </label>
  </div>
<div className="flex justify-between ">
        <div className="flex items-center gap-x-2 py-2">
        <TfiWorld className="text-white text-2xl" />
            <p className="text-white text-sm font-semibold">Active status:</p></div>
            <label className="label cursor-pointer ">
    <FormRow type="checkbox"  name='status' checked={isActive} onChange={handleCheckboxChange1} className={`toggle ${isActive ? 'bg-[#5B53FF] hover:bg-[#5B53FF]' : 'bg-[#15151C] hover:bg-[#15151C] '}`}  />
  </label>
          </div>
            <div className="md:pt-4 py-8  w-full">
      <button type='submit' className='w-full'  disabled={isSubmitting}
                    >
      <div className="btn bg-[#5B53FF] w-full flex items-center border-transparent justify-center py-3"><h1 className="text-white text-sm font-semibold">{isSubmitting?'Submitting':'Add product'}</h1></div></button >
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

export default AddProducts
