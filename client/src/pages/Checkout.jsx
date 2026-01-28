import { useEffect, useState } from 'react';
import { Footer2, FormRow, FormRowSelect } from '../components'
import { useCartContext } from '../context/cart_context'
import { ItemCheckout } from '../components'
import customFetch from '../utils/customFetch'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useUserContext } from '../context/userContext';


const Checkout = () => {
  const{cart,shipping_fee,total_amount,discount,clearCart}=useCartContext()



const navigate=useNavigate()
const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    const { address,phoneNumber,lastName,firstName,house,wilaya,city,paymentMethod,codePostal } = Object.fromEntries(formData);
    const info = {
      items:cart,
      shippingFee:shipping_fee,
      discount,
      address,
      phoneNumber,
      lastName,
      firstName,
      house,
      wilaya,
      city,
      paymentMethod,
      codePostal,
    }
    
    try {
      await customFetch.post('/orders', info);
      clearCart()
      toast.success('Order added successfully');
      return navigate('/live/orders-user');
    } catch (error) {
      toast.error(error?.response?.data?.msg || 'An error occurred');
    }
  };

  return (
    <>
    <div className="pt-[3.8rem] md:pt-[5.8rem] bg-black ">
    <div className="container ">
    <div className="  max-w-xl  sm:max-w-xl lg:max-w-6xl mx-auto md:max-w-4xl select-none py-8">

    <div className='w-full block md:hidden'>
    {/* overflow-y-scroll overflow-x-hidden */}
    <div className='border-[1px] border-[#6FC6D3] w-full rounded-lg  py-4   total'>
      <div className='px-4  w-full'>
        <div className='px-8 py-8  '>
        <h2 className='text-white font-semibold mx-auto w-max text-3xl font-custom3'>TOTAL</h2>
        </div>
        {cart.length === 0 ? (
           <div className='py-4'><h2 className="text-[#6FC6D3] font-bold text-xl w-max mx-auto tracking-wide">Your cart is empty</h2></div>
          ) :(
        <div className='flex flex-col gap-y-8'>
        {cart.map((item)=>{
          return <ItemCheckout key={item.id} {...item}/>
        })}
          <div><input type="text" className='w-full p-4 rounded-xl focus:outline-none text-white bg-[#000000] placeholder:text-[#A8A8A8] placeholder:text-xs' placeholder='Coupon or Discount Code'  /></div>
        </div>)}
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-[#A8A8A8]'>subtotal:</h2><p className='text-[#A8A8A8]'>{total_amount} DA</p></li>
        </div>
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-[#A8A8A8]'>Delivery fee:</h2><p className='text-[#A8A8A8]'> {cart.length > 0 ? shipping_fee : 0} DA</p></li>
        </div>
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-white font-semibold'>TOTAL:</h2><p className='text-white font-semibold'>
           {(Number(total_amount) + Number(cart.length > 0 ? shipping_fee : 0) - Number(cart.length > 0 ? discount : 0))} DA
          </p></li>
        </div>
      </div>
    </div>

    </div>
    <div className='flex flex-col md:flex-row  justify-between'>  <div className='w-full md:w-[calc(95%/2)]'>
    <h3 className="text-2xl mt-4 md:mt-0 lg:text-4xl tracking-tight text-white font-bold font-custom">CHECKOUT</h3>
    <p className="text-[#9D9D9D] py-4 font-semibold font-custom">Billing Details</p>
    <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  handleSubmit(formData);
                }}
              >
    <div>
    <div className='flex justify-between py-4'>
    <div className=' w-[calc(95%/2)]'>

    <FormRow
    type='text'
    name='firstName'
    className='bg-black rounded-lg w-full focus:outline-none text-white p-4 border-[1px] border-[#6FC6D3]'
    placeholder='First Name'
    />


</div>
   <div className=' w-[calc(95%/2)]'>
     <FormRow
      type='text'
      name='lastName'
      className='bg-black p-4 rounded-lg w-full text-white focus:outline-none border-[1px] border-[#6FC6D3]'
      placeholder='Last Name'
      />
      </div>
      </div>
      <div className='py-4  '>
      <FormRow
      type='text'
      name='phoneNumber'
      className='bg-black  focus:outline-none text-white p-4 w-full rounded-lg border-[1px] border-[#6FC6D3]'
      placeholder='Phone Number'
      />
      </div>
      <div className='py-4'>
     <FormRow
      type='text'
      name='address'
      className='bg-black rounded-lg focus:outline-none text-white p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Address'
      /></div>
      <div className='py-4'>
       <FormRow
      name='house'
      type='text'
      className=' focus:outline-none text-white rounded-lg p-4 w-full border-[1px]  border-[#6FC6D3] bg-black focus:bg-black'
      placeholder='Appartment,house,etc (optional)'
      /></div>
      <div className='flex items-center justify-between'>
      <div className='py-4 w-[calc(90%/3)]'>
       <FormRowSelect type='text'
       name='wilaya'
      className='bg-black focus:outline-none  text-[#9D9D9D] rounded-lg p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Wilaya'
      list={['Wilaya','Wilaya','Wilaya']}
      />
      </div><div className='py-4 w-[calc(90%/3)]'>
     <FormRow
      type='text'
      name='city'
      className='bg-black   rounded-lg p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='City'
      /></div><div className='py-4 w-[calc(90%/3)]'>
       <FormRow
      name='codePostal'
      type='text'
      className='bg-black p-4 w-full rounded-lg border-[1px] border-[#6FC6D3]'
      placeholder='codePostal'
      /></div>

      </div><div className='md:py-4'>
      <br className='hidden md:block'/><br/>
     <FormRowSelect
      type='text'
      name='paymentMethod'
      className='bg-black p-4 w-full rounded-lg border-[1px] text-[#9D9D9D] focus:outline-none border-[#6FC6D3]'
      placeholder='Payment Method'
      list={['Payment Method']}
        /></div>
        <div className='pt-12 md:pt-24'>
        <div
      className='border-b-[#2D8997] p-4 border-4 border-[#2D8997] border-t-2 border-l-2 border-r bg-[#6FC6D3]'
      style={{ background: 'rgba(111, 198, 211, 0.14)' }}
    >
      <h1 className='text-white font-semibold text-lg '> CARD PAYMENT</h1>
    </div>
    <div className='border-[#2D8997] border-2    p-2 lg:p-8'>

    <div className='py-2 md:py-4'>
     <FormRow type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
      placeholder='Card Number'
      /></div>
      <div className='flex justify-between w-full'>
      <div className='py-2 md:py-4 w-[calc(95%/2)]'>
     <FormRow type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4  w-full'
      placeholder='Expiration Date'
      /></div>  <div className='py-2 md:py-4 w-[calc(95%/2)]'>
      <FormRow type='text'
       className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
       placeholder='CVV Code'
       /></div>
      </div>
      <div className='py-4'>
     <FormRow type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
      placeholder='Name on Card'
      />
      </div>    </div>

    </div>
    <div className='py-12'>
     <button className='w-full' type='submit'  disabled={isSubmitting} > <div className='btn font-custom3 grid place-items-center bg-[#6FC6D3] border-[#2D8997] border-[1px]'><h1 className='text-black font-bold text-sm'>PAY NOW</h1></div></button>
    </div>

      </div>
      </form>
    </div>

    <div className='w-[calc(95%/2)] hidden md:block'>
    {/* overflow-y-scroll overflow-x-hidden */}
    <div className='border-[1px] border-[#6FC6D3] w-full rounded-lg  lg:min-h-[140vh] xl:min-h-fit py-12  total'>
      <div className='px-4 lg:px-8  w-full'>
        <div className='px-8 lg:px-16 py-8 lg:py-12'>
        <h2 className='text-white font-semibold mx-auto w-max md:text-3xl lg:text-5xl font-custom3'>TOTAL</h2>
        </div>
        {cart.length === 0 ? (
           <div className='py-4'><h2 className="text-[#6FC6D3] font-bold text-2xl w-max mx-auto tracking-wide">Your cart is empty</h2></div>
          ) :(
        <div className='flex flex-col gap-y-8'>
        {cart.map((item)=>{
          return <ItemCheckout key={item.id} {...item}/>
        })}
          <div><input type="text" className='w-full p-4 rounded-xl focus:outline-none text-white bg-[#000000] placeholder:text-[#A8A8A8] placeholder:text-xs' placeholder='Coupon or Discount Code'  /></div>
        </div>)}
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-[#A8A8A8]'>subtotal:</h2><p className='text-[#A8A8A8]'>{total_amount} DA</p></li>
        </div>
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-[#A8A8A8]'>Delivery fee:</h2><p className='text-[#A8A8A8]'> {cart.length > 0 ? shipping_fee : 0} DA</p></li>
        </div>
        <div className='py-4'>
          <li className='flex justify-between'><h2 className='text-white font-semibold'>TOTAL:</h2><p className='text-white font-semibold'>
           {(Number(total_amount) + Number(cart.length > 0 ? shipping_fee : 0) - Number(cart.length > 0 ? discount : 0))} DA
          </p></li>
        </div>
      </div>
    </div>

    </div>
    </div>
    </div>

    </div>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <div className='select-none'>
    <Footer2/>
    </div>
    </div>
    </>

  )
}

export default Checkout





// <div className='border-y-[1px] py-4 flex justify-between items-center'>
//         <div className="flex">
//              <div className="bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25% border-[#5B53FF] border-[1px] rounded-xl w-fit flex justify-center items-center">
//                 <img src="/src/images/Vectorr.svg" alt="" />

//              </div>

//              <div className="p-4">

//             <h2 className="text-sm font-semibold py-2 text-[#5B53FF]">{name}<br/>
// {subtitle}</h2>

// <div className="flex items-center gap-x-4">
//    <h2 className="text-white font-semibold text-sm">Size:</h2>
//    <p className="text-white text-xs">{sizes}</p>
// </div>
// <div className="flex gap-x-4  items-center">
//    <h2 className="text-white font-semibold text-sm">Flavor:</h2>
//    <p className="text-white text-xs">{flavors}</p>
// </div>
// </div>
//              </div>


//       <div className="flex item-center justify-center h-full">
//       <h1 className="text-white text-sm font-semibold">{price} DA</h1>
//       </div>
//       <div>
//      <h1 className="text-white text-sm  "> address,02<br/> NYC</h1>
//       </div>
// <div><FaCopy className="text-2xl text-white" /></div>
// <div><h1 className="text-[#5B53FF] font-semibold text-sm">track order</h1></div>
//       </div>