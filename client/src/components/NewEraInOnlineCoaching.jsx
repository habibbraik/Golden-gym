import { TbCircleCheck } from "react-icons/tb";
const NewEraInOnlineCoaching = () => {
  return (
    <div className=" container  bg-black   ">
         
         <div className="  md:px-12 py-12 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">
      <h6 className="text-lg lg:text-xl font-custom text-[#FFB800] font-medium ">A New Era in Online Coaching</h6>
      <h1 className=" text-[1.6rem] leading-[1.3] lg:text-[4.5rem] text-[#FCFCFC] mt-2 font-custom font-semibold letter lg:leading-[80px]">Step Into a New <br className="hidden lg:block"/> Era of Fitness.</h1>
      <p className="text-lg lg:text-xl mt-2 font-custom text-[#81859F]">Step into a new era of fitness with MF.an ultimate collaboration <br/>platform designed to transcend the boundaries of traditional coaching.</p>
      <div className="grid grid-rows-4 lg:grid-rows-1 lg:grid-cols-4  gap-y-8 lg:gap-x-8 py-6 lg:py-20">
      <div className="flex flex-col justify-evenly"> <TbCircleCheck className="w-[25px] h-[25px] mb-2 " style={{ color: '#FFB800' }} /><h2 className="text-base text-[#F5F5F8] font-custom font-semibold">Tailored for You</h2><p className="text-base text-[#81859F]">From beginners to advanced athletes, our coaching adapts to your skill level and goals.</p></div>
      <div className="flex flex-col justify-evenly"> <TbCircleCheck className="w-[25px] h-[25px]  mb-2" style={{ color: '#FFB800' }} /><h2 className="text-base text-[#F5F5F8] font-custom font-semibold">Real-Time Sessions</h2><p className="text-base text-[#81859F]">Experience live coaching that adjusts to your performance in the moment.</p></div>
      <div className="flex flex-col justify-evenly"> <TbCircleCheck className="w-[25px] h-[25px]  mb-2" style={{ color: '#FFB800' }} /><h2 className="text-base text-[#F5F5F8] font-custom font-semibold">Holistic Guidance</h2><p className="text-base text-[#81859F]">our approach encompasses nutrition, and continuous support.</p></div>
      <div className="flex flex-col justify-evenly"> <TbCircleCheck className="w-[25px] h-[25px]  mb-2" style={{ color: '#FFB800' }} /><h2 className="text-base text-[#F5F5F8] font-custom font-semibold">Purposeful Specialization</h2><p className="text-base text-[#81859F]">Step into a new era where coaching is crafted uniquely for each sport.</p></div>
      </div>
      </div></div>
  )
}

export default NewEraInOnlineCoaching
