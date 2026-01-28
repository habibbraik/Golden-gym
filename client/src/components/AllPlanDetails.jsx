import { useEffect, useRef ,useState} from 'react';
import Sticky from "./Sticky";
import Group from './Group'
const AllPlanDetails = () => {
  const [height, setHeight] = useState(0);
  const [height1, setHeight1] = useState(0);

  const elementRef = useRef(null);
  const elementRef1 = useRef(null);
  const resizeTimeoutRef = useRef(null);
  const resizeTimeoutRef1 = useRef(null);
  const onHeightChange = (newHeight) => setHeight(newHeight);
  const onHeightChange1 = (newHeight) => setHeight1(newHeight);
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
          onHeightChange(calculatedHeight);
        }
      }, 200); // Adjust the debounce delay as needed
    }
  
    handleResize(); // Initial call to set the correct height
    window.addEventListener('resize', handleResize);
  
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onHeightChange]);
  useEffect(() => {
    function handleResize() {
      clearTimeout(resizeTimeoutRef1.current);
      resizeTimeoutRef1.current = setTimeout(() => {
        if (elementRef1.current) {
          const offsetHeight = elementRef1.current.offsetHeight;
          const clientHeight = elementRef1.current.clientHeight;
          const boundingRect = elementRef1.current.getBoundingClientRect();
          const rectHeight = boundingRect.height;
  
          const calculatedHeight = Math.max(offsetHeight, clientHeight, rectHeight);
          onHeightChange1(calculatedHeight);
        }
      }, 200); // Adjust the debounce delay as needed
    }
  
    handleResize(); // Initial call to set the correct height
    window.addEventListener('resize', handleResize);
  
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onHeightChange1]);
  return (
    <>
    <div
     style={{ height: `${(height+height1)-30}px` }}
    className="relative rounded-[2rem]">
    <div ref={elementRef} className="nisf2 rounded-b-[2rem] absolute z-30 w-full"> 
    
    <div className="rounded-[2rem]  bg-black" >
     
      <div className="container py-8   ">
    
      <div className="  py-0  md:px-12  lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">
    
    
    <p className="  text-xl md:text-[2rem] lg:text-[2.624rem] text-[#FCFCFC] py-16 font-custom font-semibold ">Compare all plan details.</p>
    {/* <div className="relative h-[600vh] w-full z-10"> */}
    
    <div className="  w-full ">
      <div className="  pt-6  stickyy-box top-[3.8rem] lg:top-[5.8rem]   border-b-2 border-solid z-10 border-[#BDBDF41A]  ">
    
      <div className="grid grid-cols-4">
        <Sticky />
        <Sticky />
        <Sticky />
        <Sticky />
      
      </div>
      </div>
      <div className="grid grid-rows-26 gap-4">
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
        <Group />
      </div>
      </div>
      </div>
    </div></div>
    
     </div>
    
      <div
      style={{ top: `${(height)-60}px` }}
      ref={elementRef1}
      className=" absolute w-full  z-20 ">
      <div  className="relative  w-full before:bg-[url('/src/images/pexels-dany-lovehill-10342009.jpg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[50%]  before:content-[''] before:w-full  before:bg-cover before:bg-center before:bg-no-repeat  h-[120vh]"></div>
  
      </div></div>
    </>
  )
}

export default AllPlanDetails
