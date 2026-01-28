import { useState, useEffect,useRef } from 'react';
const NutritionalSupplement = ({height,onHeightChange1}) => {
  const [topValue, setTopValue] = useState(50); // default to 50px
  const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);

    const [isScrolled1, setIsScrolled1] = useState(false);
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [isScrolled3, setIsScrolled3] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const targetElement1 = document.getElementById('scrollTarget');
      const targetElement2 = document.getElementById('scrollTarget2');
      const targetElement3 = document.getElementById('scrollTarget3');

      if (targetElement1) {
        const topPosition1 = targetElement1.getBoundingClientRect().top+500 ;
        setIsScrolled1(topPosition1 < window.innerHeight);
      }

      if (targetElement2) {
        const topPosition2 = targetElement2.getBoundingClientRect().top+500;
        setIsScrolled2(topPosition2 < window.innerHeight);
      }
      if (targetElement3) {
        const topPosition3 = targetElement3.getBoundingClientRect().top+500 ;
        setIsScrolled3(topPosition3 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint in Tailwind
        setTopValue(400);
      } else {
        setTopValue(50);
      }
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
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
    <div ref={elementRef} style={{ top: `${height-topValue}px` }}
     className="absolute   w-full ">
    <div className="porsntage relative z-[8] md:px-12 lg:px-0 bg-black shadow before:rounded-sm rounded-b-[2rem]">
    <div className="relative  z-[-99]   lg:h-[250vh]     ">
    <div className="sticky top-0 z-[999]">
    <div className="container  mx-auto py-16 md:py-24 lg:py-0  ">


    <div className="   py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">

      <div className="  flex flex-col lg:flex-row  justify-between items-start relative ">
        <div className="lg:sticky top-[5.8rem] w-full   ">
        <div></div>
        <div className="flex flex-col w-full "><h1 className="text-[#FCFCFC]  text-xl leading-[1.3]  lg:text-[1.65rem] lg:leading-[32px] font-medium mb-4 font-custom ">Results you can see.<br/> And measure.</h1><p className="lg:text-xl text-[#81859f] lg:leading-[29px]  font-medium  font-custom">Witness and quantify <br className='hidden lg:block'/>  the positive impact <br className='hidden lg:block' /> on your health and fitness journey <br className='hidden lg:block' /> with our premium supplements. <br className='hidden lg:block' />See the visible results <br className='hidden lg:block'/>and track your progress as you work <br/>towards your wellness goals.</p></div>
        </div>
          <div>
            <div className=" flex-col "><div className='flex'><h2 className=" text-[6.5rem] lg:text-[12.5rem]   font-semibold text-[#fcfcfc] lg:leading-[230px] flex items-start red-div font-custom  ">870 </h2><div className="text-[2.5rem] lg:text-[5.5rem]  text-[#FCFCFC] font-custom relative  w-fit before:bg-gradient-to-tl from-black to-transparent  h-fit    before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[0%] lg:before:opacity-[90%]   before:content-[''] before:w-full  flex justifey-end ">%</div></div><div><h2 className="text-sm lg:text-xl text-[#81859f]  font-custom ">return on investment after 3 years</h2></div> </div>
            <div className=" flex-col "><div className='flex'><h2 className="text-[6.5rem] lg:text-[12.5rem]   font-semibold text-[#fcfcfc] lg:leading-[230px] flex items-start red-div font-custom  ">100 </h2><div className="text-[2.5rem] lg:text-[5.5rem]  text-[#FCFCFC] font-custom relative  w-fit before:bg-gradient-to-tl from-black to-transparent  h-fit    before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[0%] lg:before:opacity-[90%]  before:content-[''] before:w-full  flex justifey-end ">%</div></div><div><h2 className="text-sm lg:text-xl text-[#81859f]  font-custom ">return on investment after 3 months</h2></div> </div>
            <div className=" flex-col "><div className='flex'><h2 className="text-[6.5rem] lg:text-[12.5rem]   font-semibold text-[#fcfcfc] lg:leading-[230px] flex items-start red-div font-custom  ">26 </h2><div className="text-[2.5rem] lg:text-[5.5rem]  text-[#FCFCFC] font-custom relative  w-fit before:bg-gradient-to-tl from-black to-transparent  h-fit    before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:opacity-[0%] lg:before:opacity-[90%]  before:content-[''] before:w-full  flex justifey-end ">%</div></div><div><h2 className="text-sm lg:text-xl text-[#81859f]  font-custom ">26% More Productivity in <br/>Your Fitness Journey</h2></div> </div>

          </div></div>

        </div></div>
      </div>
      </div>


























      <div className="relative  z-[99] py-32  container">
      <div className="   py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl  lg:max-w-full xl:mr-0 2xl:col-span-2 ">
      <h3 className="text-center text-lg  lg:text-xl font-medium text-[#47ebeb] font-custom">nutritional supplement</h3>
      <p className="text-center text-3xl md:text-4xl lg:text-[4.5rem] leading-[1.02] font-custom font-semibold mb-2 tracking-[20%] text-[#FCFCFC]">Exploring Types </p>
      <p className="text-center text-3xl md:text-4xl lg:text-[4.5rem] leading-[1.02] font-custom font-semibold mb-2 tracking-[20%] text-[#FCFCFC]"> Nutritional Supplements.</p>
      <p className="text-center text-base md:text-xl leading-[1.45]  font-custom text-[#81859f]">Embark on a journey into the realm of nutritional supplements, where  the quest <br className='hidden lg:block'/> for optimal health meets a myriad of dietary possibilities.</p>
    </div>
    <div className="max-w-md sm:max-w-xl  md:max-w-6xl mx-auto  py-24 ">
      <div>
      <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card7 img card7  z-[1] shadow"><div className="   h-full w-full "><img className={` md:h-[30rem] shadow-xl block  h-[25rem] object-cover  object-end w-full lg:hidden rounded-[2rem] `} src="src/images/Warrior, Creatine Monohydrate Powder - Micronised for Easy Mixing - for Recovery & Performanc.jpg" /></div></div>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center  ">
      <div id='scrollTarget2'  className="h-[527.47px] w-[521.68px] hidden lg:block rounded-[2rem] card7 img card7 image-container shadown"><div className="image-container h-full"><img className={`h-[120vh] xl:h-auto w-full transition-transform duration-[1s]${isScrolled2 ? ' translate-y-[0%]   ' : ''} `} src="src/images/Warrior, Creatine Monohydrate Powder - Micronised for Easy Mixing - for Recovery & Performanc.jpg" alt="" /></div></div>
      <div className=" py-7 lg:pr-12"><h3 className="text-[#81859f] text-[14px] font-[600] font-custom leading-[22px] ">The Creatine Advantage</h3><h6 className="text-[26px] font-[600] leading-[32px] text-[#FCFCFC] font-custom mt-4">Strength Unleashed,<br/>Energy Empowered.</h6><p className="text-base  md:leading-[1.3] font-[400] leading-[23px] text-[#81859F] font-custom tracking-[20%] mt-3 "> Discover the transformative impact <br className='md:hidden lg:block'/> of  creatine supplements, the powerhouse <br className='md:hidden lg:block'/> of muscle support. Creatine is a naturally <br className='md:hidden lg:block'/> occurring compound that plays a crucial <br className='md:hidden lg:block'/>role in the production of energy during <br className='md:hidden lg:block'/>high-intensity activities,making it a go-to<br className='md:hidden lg:block' /> choice for athletes and fitness enthusiasts<br className='md:hidden lg:block' /> seeking enhanced performance..</p><h6 className="text-[14px] text-[#f5f5f8] font-custom font-semibold mt-4 ">See more</h6></div>
      </div>
      <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card2 img card2  z-[1] shadow"><div className="   h-full w-full "><img className={` md:h-[30rem] shadow-xl block  h-[25rem] object-cover  object-end w-full lg:hidden rounded-[2rem] `} src="src/images/57bd3b08-1012-4bef-8965-5c6daa1d42ea.jpg" /></div></div>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center pt-0 lg:pt-32 ">
      <div className="py-7 px-0 lg:pl-12 "><h3 className="text-[#81859f] text-[14px] font-[600] font-custom leading-[22px] ">Nourishing from Within</h3><h6 className="text-[26px] font-[600] leading-[32px] text-[#FCFCFC] font-custom mt-4">Muscle Support  <br/>System.</h6>
      <p className="text-[16px] font-[400] leading-[23px] text-[#81859F] font-custom tracking-[20%] mt-3 ">      Unlock the power of Branched-Chain <br className='md:hidden lg:block'/> Amino Acids (BCAAs) as your dedicated<br className='md:hidden lg:block'/> muscle support system. These essential <br className='md:hidden lg:block'/>amino acids, including leucine, isoleucine, <br className='md:hidden lg:block'/>and valine, play a pivotal role in promoting <br className='md:hidden lg:block'/> muscle growth, repair, and maintenance.</p><h6 className="text-[14px] text-[#f5f5f8] font-semibold mt-4 font-custom ">See more</h6></div>



      <div id='scrollTarget' className="h-[527.47px] w-[521.68px]  hidden lg:block rounded-[2rem] card2 img card2 image-container shadown"><div className="image-container h-full"><img className={` h-[110vh] xl:h-auto   w-full transition-transform duration-[1s] ${isScrolled1 ? ' translate-y-[-10%]  ' : ''}`} src="src/images/57bd3b08-1012-4bef-8965-5c6daa1d42ea.jpg" alt="" /></div></div>
      </div>
    </div>
    {/* ${scrollPosition >=  7248 ? ' translate-y-[-10%]  ' : ''} */}
    <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card9 img card9  z-[1] shadow"><div className="   h-full w-full "><img className={`  shadow-xl block  h-[25rem] object-cover  object-end w-full lg:hidden rounded-[2rem] `} src="src/images/téléchargement (5).jpg" /></div></div>
    <div className="flex flex-col lg:flex-row justify-between py-7 lg:pt-32 pb-0">
      <div id='scrollTarget3' className="h-[527.47px] w-[521.68px] hidden lg:block  rounded-[2rem] card9 img card9 image-container shadown "><div className="image-container h-full w-full"><img className={`h-[110vh] xl:h-auto  w-full     transition-transform duration-[1s]  ${isScrolled3 ? ' translate-y-[-10%]  ' : ''}`} src="src/images/téléchargement (5).jpg" alt="" /></div></div>
      <div className="lg:pr-12 lg:pt-32 "><h3 className="text-[#81859f] text-[14px] font-[600] font-custom leading-[22px]  ">Multivitamin Supplements</h3><h6 className="text-[26px] font-[600] leading-[32px] text-[#FCFCFC] font-custom mt-4">Essential<br/>Nutrient Hub.</h6><p className="text-[16px] font-[400] leading-[23px] text-[#81859F] font-custom tracking-[20%] mt-3 ">                                                                                                                                                                                                                                                                    Build a robust defense. Multivitamins <br className='md:hidden lg:block'/>contribute to immune system support <br className='md:hidden lg:block'/>by providing key nutrients <br className='md:hidden lg:block'/>like vitamin C, vitamin D, and zinc,<br className='md:hidden lg:block'/> helping your body fend off common illnesses.</p><h6 className="text-[14px] text-[#f5f5f8] font-semibold mt-4 ">See more</h6></div>

      </div></div>

    </div>
    <div>
    <div>
          </div>
          </div>
          </div>
    </div>

  )
}

export default NutritionalSupplement
