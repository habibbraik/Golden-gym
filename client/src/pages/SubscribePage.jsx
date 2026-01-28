import { Footer2, FormRow, FormRowSelect } from '../components'
import { useUserContext } from '../context/userContext'
import customFetch from '../utils/customFetch'
import {TEAM_PLAN} from '../utils/constants'
import { Form } from 'react-router-dom'
import { toast } from 'react-toastify'
import { redirect } from 'react-router-dom'
export const action=async({request})=>{
  const formData=await request.formData()
  const data=Object.fromEntries(formData)
  try{
    await customFetch.post('users/upgradeUser',data)
    toast.success('upgrade successfully')
    return redirect('/checkout')
  }catch(error){
    toast.error(error?.response?.data?.msg)
    return error
  }
}
const SubscribePage = () => {
  const{user}=useUserContext()
  return (
    <div className="pt-[5.8rem] bg-black">

    <div className="container ">
    <div className="  max-w-xl  sm:max-w-xl lg:max-w-6xl mx-auto md:max-w-full select-none md:py-8">
    <div className='flex flex-col md:flex-row justify-between'>
       <div className='w-full block md:hidden'>
    <div className='border-[1px] border-[#6FC6D3] rounded-lg  total'>
      <div className='px-4 py-12 w-full'>
        <div>
        <h2 className='text-white font-semibold font-custom   text-xl'>Buying subscription Plan</h2>
       <div className='flex items-center gap-x-4'> <h4 className='text-white font-bold  py-8 text-xl'>8400 DA</h4>
        <p className='text-[#BFBFBF] font-semibold text-xs font-custom3'>per<br/>
month</p></div>
        </div>



          <div><input type="text" className='w-full p-3 md:p-4 rounded-xl focus:outline-none text-white bg-[#000000]  placeholder:text-[#A8A8A8] placeholder:text-xs' placeholder='Coupon or Discount Code'  /></div>


        <div className='py-4'>
          <li className='flex justify-between py-2'><h2 className='text-[#A8A8A8] text-sm md:text-base'>subtotal:</h2><p className='text-[#A8A8A8] text-sm md:text-base'>8400 DA</p></li>
          <li className='flex justify-between py-2'><h2 className='text-[#A8A8A8] text-sm md:text-base'>Golden gym premium subscription:</h2><p className='text-[#A8A8A8] text-sm md:text-base'>8400 DA</p></li>
        </div>
        <div className='py-4 md:py-12'>
          <li className='flex justify-between'><h2 className='text-white font-semibold text-xl'>TOTAL:</h2><p className='text-white font-semibold text-xl'>8400 DA</p></li>
        </div>
      </div>
    </div>

    </div>
       <div className='w-full mt-8 md:mt-0 w-[calc(100%/2)] lg:w-[calc(90%/2)]'>
    <h3 className="text-2xl md:text-3xl  lg:text-4xl tracking-tight subscrib font-black leading-[1] lg:leading-[50px]  font-custom ">SUBSCRIBING TO GOLDEN</h3>
    <div className='flex gap-x-4 items-center'> <h3 className='text-2xl md:text-3xl lg:text-4xl font-custom tracking-tight subscrib font-black leading-[50px]'>GYM PREMIUM</h3><img className='h-6 md:h-8 ' src="/src/images/Guarantee.svg" alt="" /></div>
    <div className='py-4'>
    <div className='flex justify-between px-8 md:px-12 bg-[#0F0F0F] p-4 rounded-lg'>
        <h2 className='text-[#B5B5B5] text-xs md:text-sm lg:text-base '>Current Email</h2>
        <p className='text-[#B5B5B5] text-xs  md:text-sm lg:text-base'>{user.email}</p>
    </div></div>
    <Form method="post">
      <div>
    <div className='py-4 relative  '>

  <label htmlFor="id"><h1 className='text-[#B5B5B5] p-2'>Team Plan</h1></label>
       <FormRowSelect
       id='id'
      type='select'
      name='teamPlan'
      list={Object.values(TEAM_PLAN)}
      defaultValue={TEAM_PLAN.BODYBUILDING}
      className='bg-black  focus:outline-none text-[#B5B5B5] p-4 w-full rounded-lg border-[1px] border-[#6FC6D3]'

      />
    </div>
    <div className='flex justify-between py-4'>
    <div className=' w-[calc(95%/2)]'>
    <FormRow
      type='text'
      name='name'
      defaultValue={user.name}
      className='bg-black rounded-lg w-full focus:outline-none text-white p-4 border-[1px] border-[#6FC6D3]'
      placeholder='First Name'
      />

   </div>
   <div className=' w-[calc(95%/2)]'>
     <FormRow
      type='text'
      name='lastName'
      defaultValue={user.lastName}
      className='bg-black p-4 rounded-lg w-full text-white focus:outline-none border-[1px] border-[#6FC6D3]'
      placeholder='Last Name'
      />
      </div>
      </div>
      <div className='py-4  '>
       <FormRow
      type='number'
      name='phoneNumber'
      defaultValue={user.phoneNumber}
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
      type='text'
      name='addressLine'
      className='bg-black focus:outline-none text-white rounded-lg p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Address LIne (optional)'
      /></div>
      <div className='flex items-center justify-between'>
      <div className='py-4 w-[calc(90%/3)]'>
       <FormRowSelect
      type='text'
      name='wilaya'
      list={['Wilaya','Wilaya','Wilaya']}
      className='bg-black focus:outline-none  text-[#9D9D9D] rounded-lg p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Wilaya'
      />
      </div><div className='py-4 w-[calc(90%/3)]'>
     <FormRow
      type='text'
      name='city'
      className='bg-black   rounded-lg p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='City'
      /></div><div className='py-4 w-[calc(90%/3)]'>
       <FormRow
      type='text'
      name='codePostal'
      className='bg-black p-4 w-full rounded-lg border-[1px] border-[#6FC6D3]'
      placeholder='Code postal'
      /></div>

      </div><div className='md:py-4'>
      <br/><br/>
     <FormRowSelect
      type='text'
      name='paymentMethod'
      list={['paymentMethod','paymentMethod']}
      className='bg-black p-4 w-full rounded-lg border-[1px] text-[#9D9D9D] focus:outline-none border-[#6FC6D3]'
      placeholder='Payment Method'
      />
      </div>
        <div className='pt-12 md:pt-24'>
        <div
      className='border-b-[#2D8997] p-4 border-4 border-[#2D8997] border-t-2 border-l-2 border-r bg-[#6FC6D3]'
      style={{ background: 'rgba(111, 198, 211, 0.14)' }}
    >
      <h1 className='text-white font-semibold text-base md:text-lg'>CARD INFORMATION</h1>
    </div>
    <div className='border-[#2D8997] border-2    p-4 lg:p-8'>

    <div className='py-2 md:py-4'>
     <FormRow
      type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
      placeholder='Card Number'
      /></div>
      <div className='flex justify-between w-full'>
      <div className='py-4 w-[calc(95%/2)]'>
     <FormRow
      type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4  w-full'
      placeholder='Expiration Date'
      /></div>  <div className='py-4 w-[calc(95%/2)]'>
      <FormRow
       type='text'
       className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
       placeholder='CVC Code'
       /></div>
      </div>
      <div className='py-2 md:py-4'>
     <FormRow
      type='text'
      className='bg-[#0F0F0F] rounded-lg focus:outline-none text-white p-4 w-full '
      placeholder='Name on Card'
      /></div>
    </div>

    </div>
    <div className='py-12'>
      <button type='submit' className='w-full'><div className='btn  grid place-items-center bg-[#6FC6D3] border-[#2D8997] border-[1px]'><h1 className='text-black font-bold text-sm'>BUY PLAN</h1></div></button>
    </div>
    </div>
    </Form>
    </div>
    <div className='w-[calc(95%/2)] hidden md:block '>
    <div className='border-[1px] border-[#6FC6D3] rounded-lg  h-[120vh] total'>
      <div className='px-4 lg:px-12  w-full'>
        <div className='py-8 lg:py-12'>
        <h2 className='text-white font-semibold font-custom  text-xl'>Buying subscription Plan</h2>
       <div className='flex items-center gap-x-4'> <h4 className='text-white font-bold  py-8 md:text-3xl text-5xl'>8400 DA</h4>
        <p className='text-[#BFBFBF] font-semibold text-sm font-custom3'>per<br/>
month</p></div>
        </div>



          <div><input type="text" className='w-full p-4 rounded-xl focus:outline-none text-white bg-[#000000] placeholder:text-[#A8A8A8] placeholder:text-xs' placeholder='Coupon or Discount Code'  /></div>


        <div className='py-4'>
          <li className='flex justify-between py-2'><h2 className='text-[#A8A8A8]'>subtotal:</h2><p className='text-[#A8A8A8]'>8400 DA</p></li>
          <li className='flex justify-between py-2'><h2 className='text-[#A8A8A8]'>Golden gym premium subscription:</h2><p className='text-[#A8A8A8]'>8400DA</p></li>
        </div>
        <div className='py-12'>
          <li className='flex justify-between'><h2 className='text-white font-semibold text-3xl'>TOTAL:</h2><p className='text-white font-semibold text-3xl'>8400 DA</p></li>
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

  )
}

export default SubscribePage
