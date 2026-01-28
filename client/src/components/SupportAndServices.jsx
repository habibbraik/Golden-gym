import { IoIosCheckmarkCircle } from "react-icons/io";
import { useEffect, useRef ,useState} from 'react';
const SupportAndServices = () => {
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
   
    
  
    <div
    style={{ height: `${(height+height1)-30}px` }}
    className="relative rounded-[2rem] z-30    ">
      <div ref={elementRef} className=" absolute w-full z-20 rounded-b-[2rem] shadowPro bg-black ">
    <div className="container py-4 md:px-12  ">
    <div className="  relative py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl  xl:mr-0 2xl:col-span-2 ">
          <div className="container"><h6 className="text-xl font-custom text-[#FFB800]">Support and services</h6>
          <h1 className="text-4xl md:text-5xl lg:text-7xl text-[#FCFCFC] mt-2 font-custom font-semibold leading-[1.2]  lg:leading-[70px] ">Tailored for Online  <br/>Coaching Excellence.</h1>
          <p className="text-xl mt-2 font-custom text-[#81859F]">Experience tier-one support that sets the standard for excellence<br/> in the online coaching industry.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-4 lg:gap-x-4   py-20">
          <div className="bg-[#9D9DFF0D] p-6  md:py-10 lg:p-8 bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25  rounded-[2rem]"><IoIosCheckmarkCircle className="w-[23px] h-[23px] mb-2 " style={{ color: '#8952FD' } }/><h2 className="text-[16px] py-1 text-[#F5F5F8] font-custom font-semibold">Unparalleled Support</h2><p className="text-[16px] py-2 text-[#81859F] font-custom leading-[23px]">Our platform ensures swift access to personalized services, aligning with the objective of providing unwavering support for your online coaching journey.</p></div>
          <div className="bg-[#9D9DFF0D] p-6 md:py-10 lg:p-8 bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25 rounded-[2rem]"><IoIosCheckmarkCircle className="w-[23px] h-[23px] mb-2 " style={{ color: '#8952FD' } }/><h2 className="text-[16px] py-1 text-[#F5F5F8] font-custom font-semibold">Versatile Gym Services</h2><p className="text-[16px] py-2 text-[#81859F] font-custom leading-[23px]">Navigate the diverse offerings at  effortlessly. Similar to Golden Gym personalized services, our gym provides various fitness programs and specialized services, offering gym-goers the flexibility to engage with a range of fitness resources.</p></div>
          <div className="bg-[#9D9DFF0D] p-6 md:py-10 lg:p-8  bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25 rounded-[2rem]"><IoIosCheckmarkCircle className="w-[23px] h-[23px] mb-2 " style={{ color: '#8952FD' } }/><h2 className="text-[16px] py-1 text-[#F5F5F8] font-custom font-semibold">Fitness Precision and Adaptability</h2><p className="text-[16px] py-2 text-[#81859F] font-custom leading-[23px]">Achieve fitness precision with state-of-the-art equipment and expert guidance. Our gym dynamically adapts to your fitness needs, ensuring a personalized journey tailored to the unique goals of each member.</p></div>
        </div>
</div>
</div></div>
</div>


     
<div
style={{ top: `${(height)-30}px` }}
ref={elementRef1}
className="absolute  z-10 w-full">
  
<div className =" relative  rounded-t-[3rem] w-full before:bg-[url('/src/images/pexels-thisisengineering-3912516.jpg')]  before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 after:opacity-[80%] after:bg-black after:inset-0 after:absolute after:content-[''] after:w-full  before:content-[''] before:w-full  before:bg-cover before:bg-center before:bg-no-repeat h-screen flex  items-end  ">
<div className="container">
<div className=" relative z-10 py-8 md:px-12 lg:py-24 max-w-md  sm:max-w-xl md:max-w-7xl xl:w-max xl:mr-0 2xl:col-span-2 ">
       <h3 className="text-xl text-[#FFB800] font-medium mb-2 lg:mb-6 font-custom">Q&A Session</h3><p className="text-4xl md:text-5xl md:leading-[1.3] lg:text-7xl text-[#FCFCFC] font-semibold lg:leading-[70px] mb-1 lg:mb-4 font-custom">Start Engaging  <br/>in Coaching Session . </p>
  <p className="text-xl text-[#81859F]  font-custom"> Q&A Session is a revolutionary feature that enables participants to submit questions<br className="hidden lg:block"/> and engage with coaches in real-time during live coaching sessions.</p>
                                                   
    </div></div>
    </div>
    </div>



     
    </div>

  )
}

export default SupportAndServices
