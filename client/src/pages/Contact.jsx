import { Footer2, FormRow } from "../components"

const Contact = () => {
  return (
    <>
    <div className="pt-[5.8rem] bg-black h-[200vh]">
            <div className="container "> 

 

<div className="  max-w-xl px-3 sm:max-w-xl lg:max-w-6xl mx-auto md:max-w-xl select-none lg:px-24 py-8">
<label htmlFor='id'><h1 className="text-white text-2xl py-2 font-custom">Name:</h1></label>
      <FormRow  type='text' 
      className='bg-black p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Name'
      />
      <br/>
      <label htmlFor='id'><h1 className="text-white text-2xl py-2 font-custom">Email address:</h1></label>
       <FormRow 
      className='bg-black p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='youremail@gmail.com'
      />
        <br/>
        <label htmlFor="id"><h2 className="text-white text-2xl py-2 font-custom">Messaage:</h2></label>
        <textarea 
        rows={12}
      className='bg-black  focus:outline-none  py-2 p-4 w-full border-[1px] border-[#6FC6D3]'
      placeholder='Enter your message'
      id='id'
      />
      <br/>
      <br/>
      <div className="flex items-center justify-center border-transparent px-8 btn bg-[#6FC6D3] rounded-lg w-fit">
        <h1 className="text-[#0E0E0E] font-bold text-lg  tracking-wider font-custom">Submit</h1>
      </div>
      </div>
      </div>
    </div>
    <div>
      <Footer2/>
    </div>
  </>
  )
}

export default Contact
