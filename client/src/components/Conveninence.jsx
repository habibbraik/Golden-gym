import { TbCircleCheck } from "react-icons/tb";
import { useEffect, useRef} from 'react';
const Conveninence = ({height1,height,height2,onHeightChange3}) => {
  const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
useEffect(() => {
  function handleResize() {
    clearTimeout(resizeTimeoutRef.current);
    resizeTimeoutRef.current = setTimeout(() => {
      if (elementRef.current) {
        const offsetHeight = elementRef.current.offsetHeight;
        const clientHeight = elementRef.current.clientHeight;
        const boundingRect = elementRef.current.getBoundingClientRect();
        const rectHeight = boundingRect.height;

        const calculatedHeight = Math.max(offsetHeight, clientHeight, rectHeight);
        onHeightChange3(calculatedHeight);
      }
    }, 200); // Adjust the debounce delay as needed
  }

  handleResize(); // Initial call to set the correct height
  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, [onHeightChange3]);
  return (
    <div
    ref={elementRef}
    style={{ top: `${(height1 + height+height2)-(530+530)}px` }}
    className="   rounded-t-[3rem] absolute    w-full  z-20 h-fit  ">

<div className="relative before:rounded-t-[3rem] bg-black xs:h-[150vh] 3xl:h-screen flex items-end   before:bg-[url('/src/images/pexels-tima-miroshnichenko-5327446.jpg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[40%]  before:content-[''] before:w-full  before:bg-cover before:bg-center before:bg-no-repeat ">

<div className='bg-gradient-to-t from-[#000000] to-transparent relative w-full  '>
  <div className=" pt-[4rem] lg:pt-[14.5rem] container">
        <div className="rounded-[2rem] max-w-md sm:max-w-xl md:max-w-6xl lg:max-w-7xl  lg:py-24   md:px-8  md:pt-[11.5rem] py-[50px]  "><h3 className=" text-lg md:text-xl text-[#FFB800] mb-4  font-custom relative ">Convenience</h3><h1 className="relative leading-[1.1]  text-[2rem] md:text-6xl lg:text-7xl text-[#FCFCFC]   mb-4  font-custom font-semibold lg:leading-[70px] ">Witness the workout <br/> without the commute.</h1>
  <p className="text-lg md:text-xl text-[#81859F] font-custom relative ">Instantly share the latest gains with your entire fitness crew.</p>

  <div className="grid  lg:grid-cols-4 gap-4 mt-12  relative  ">
    <div><TbCircleCheck className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }}/><h6 className="text-base text-[#F5F5F8] font-custom font-semibold" >Avoid muscle imbalances .</h6><p className="text-[#81859F] font-custom relative">Assess workouts and make essential adjustments while you’re in training to prevent potential injuries later.</p></div>
    <div><TbCircleCheck className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }}/><h6 className="text-base text-[#F5F5F8] font-custom font-semibold">Build different muscle groups .</h6><p className="text-[#81859F] font-custom relative">Quickly create cuts for various audiences or countries. Editing can start almost in real time.</p></div>
    <div><TbCircleCheck className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }}/><h6 className="text-base text-[#F5F5F8] font-custom font-semibold">Manage multiple exercises.</h6><p className="text-[#81859F] font-custom relative">Monitor simultaneous shoots in different locations. Video village is now only a click away.</p></div>
    <div><TbCircleCheck className="w-[25px] h-[25px] mb-4 " style={{ color: '#FFB800' }}/><h6 className="text-base text-[#F5F5F8] font-custom font-semibold">Connect with followers in real-time.</h6><p className="text-[#81859F] font-custom relative">Choose takes from live events in progress, and then post to social media before it’s old news.</p></div>
    </div>

    </div>
    </div>
    </div>
    </div>
    </div>



  )
}

export default Conveninence
