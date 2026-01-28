import { useState,useEffect,useRef } from "react";
const NutiritionalIntegration = ({height1,onHeightChange2}) => {
    // const [scrollPosition, setScrollPosition] = useState(0)
    const [isScrolled4, setIsScrolled4] = useState(false);
    const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
    useEffect(() => {
      const handleScroll = () => {
        const targetElement4 = document.getElementById('scrollTarget4');


        if (targetElement4) {
          const topPosition4 = targetElement4.getBoundingClientRect().top+200;
          setIsScrolled4(topPosition4 < window.innerHeight);
        }

      };

      window.addEventListener('scroll', handleScroll);
      return () => {
        window.removeEventListener('scroll', handleScroll);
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
            onHeightChange2(calculatedHeight);
          }
        }, 200); // Adjust the debounce delay as needed
      }

      handleResize(); // Initial call to set the correct height
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, [onHeightChange2]);

  return (
    <div ref={elementRef} style={{ top: `${height1+500}px` }} className="absolute supplement w-full  z-[7]">
    <div className="relative supplement   container  z-[-999]">
  {/* <div className="text-black  h-[300vh] "> */}


  <div className="red-div"></div>

  <div className="  md:px-0 lg:px-0
   py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl     lg:max-w-full xl:mr-0 2xl:col-span-2 ">
      <div className="relative h-[170vh] lg:h-[180vh] z-[999]  ">
        <div className="xs:sticky xs:top-[15rem] md:top-auto   lg:sticky lg:top-[15rem] md:absolute md:bottom-0  absolute bottom-0 ">
    <h3 className="text-start lg:text-center text-xl font-custom font-medium text-[#47ebeb]">Nutritional Integration</h3>
    <p className="text start lg:text-center text-2xl mt-4 sm:mt-0 xs:text-3xl md:text-5xl md:mt-2 lg:mt-0 lg:text-7xl font-custom leading-[1.02] font-semibold mb-2 text-[#FCFCFC]">Why Nutritional Supplements are Essential.</p>
    <p className="text-start lg:text-center text-base mt-4  sm:mt-0 xs:text-lg lg:text-xl font-custom leading-[1.45] text-[#81859f]">Seamless integration into your wellness routine, as vital as a nutrient in your diet. Nutritional supplements play a crucial role in enhancing your overall health, seamlessly becoming part of your daily life. Explore the reasons why incorporating them into your routine is essential for your well-being.
  </p>
  </div>
  </div>
  <div className="py-24  lg:px-0 lg:py-64 w-full">
  <div className="flex flex-col md:flex-row justify-between w-full gap-y-8 md:gap-8">
    <div className=" flex flex-col  justify-between md:w-[50%] ">





  <div className="h-[30.6rem] lg:h-[32.6rem]   md:w-full bg-white mb-8 rounded-[2rem] habib relative overflow-hidden">


    <div className="   flex flex-col items-center justify-center py-12">
    <div className="absolute top-0 w-full h-[50%] lg:h-auto   overflow-hidden rounded-t-[2rem]"><img src="/src/images/fa32c999bdc1df6d50dfc50c06bc89976f5ab0b8-528x522.webp" alt="" /></div>
    <div className="absolute bottom-0 h-[50%] lg:h-auto   w-full">
    <div className=" xs:py-12 lg:py-0">  <h3 className="text-[#FCFCFC] text-xl md:text-xl lg:text-[1.63rem]  font-custom font-semibold text-center pb-4 lg:pb-8  ">Addressing Nutritional Gaps</h3>
  <p className="text-base text-[#81859f]  lg:text-base font-custom px-4 font-meduim  pb-6 text-center">challenging to consistently maintain a well-balanced diet that provides all the essential nutrients your body needs.</p>

  <p className="text-[#f5f5f8] text-sm text-center font-custom w-full  font-semibold pb-8 ">Learn More</p>

  </div>
  </div>
  </div>
  </div>
     <div className="h-[30.6rem] lg:h-[32.6rem] md:w-full bg-white rounded-[2rem] habib relative overflow-hidden">


    <div className="   flex flex-col items-center justify-center py-12">
    <div className="absolute top-0 w-full h-[50%] lg:h-auto   overflow-hidden rounded-t-[2rem]"><img src="/src/images/fa32c999bdc1df6d50dfc50c06bc89976f5ab0b8-528x522.webp" alt="" /></div>
    <div className="absolute bottom-0 h-[50%] lg:h-auto   w-full">
    <div className=" xs:py-12 lg:py-0">
  <h3 className="text-[#FCFCFC] lg:text-[1.63rem] md:text-xl font-custom font-semibold text-center pb-4 lg:pb-8 ">Supporting Health Goals</h3>
  <p className="text-base text-[#81859f]  lg:text-base  px-4 font-meduim font-custom pb-6 text-center">Nutritional supplements are designed to address specific health goals or concerns.</p>

  <p className="text-[#f5f5f8] text-sm font-semibold text-center font-custom  pb-8  ">Learn More</p>
</div>
  </div>
  </div>
  </div>

     </div>

      <div id='scrollTarget4' className={` md:w-[50%]   ${isScrolled4   ? ' lg:translate-y-[-10%]  ' : 'lg:translate-y-[15%] '} transition-transform duration-[3s] `}>
      <div className="h-[30.6rem]  lg:h-[32.6rem] md:w-full bg-white mb-8  rounded-[2rem] habib relative overflow-hidden">



      <div className="   flex flex-col items-center justify-center py-12">
      <div className="absolute top-0 w-full h-[50%] lg:h-auto    overflow-hidden rounded-t-[2rem]"><img src="/src/images/fa32c999bdc1df6d50dfc50c06bc89976f5ab0b8-528x522.webp" alt="" /></div>
      <div className="absolute bottom-0 h-[50%] lg:h-auto   w-full">
      <div className=" xs:py-12 lg:py-0">
    <h3 className="text-[#FCFCFC] lg:text-[1.63rem]  font-custom font-semibold text-center pb-4 lg:pb-8 md:text-xl  ">Optimizing Performance </h3>
    <p className="text-base text-[#81859f] lg:text-base font-custom px-4 font-meduim  pb-6 text-center">For individuals engaged in regular physical activity or demanding mental tasks, nutritional supplements.</p>

    <p className="text-[#f5f5f8]  text-center font-semibold font-custom text-sm pb-8">Learn More</p>
    </div>
    </div>
    </div>
    </div>
      <div className=" h-[30.6rem] lg:h-[32.6rem] md:w-full  bg-white rounded-[2rem] habib relative overflow-hidden">


      <div className="   flex flex-col items-center justify-center ">

      <div className="absolute top-0 w-full h-[50%] lg:h-auto   overflow-hidden rounded-t-[2rem]"><img src="/src/images/fa32c999bdc1df6d50dfc50c06bc89976f5ab0b8-528x522.webp" alt="" /></div>
      <div className="absolute bottom-0  h-[50%] lg:h-auto   w-full">
      <div className=" xs:py-12 lg:py-0">
    <h3 className="text-[#FCFCFC] lg:text-[1.63rem]  font-custom font-semibold text-center pb-4 lg:pb-8 md:text-xl ">Convenience and Accessibility</h3>
    <p className="text-base  lg:text-base text-[#81859f]  px-4 font-meduim font-custom pb-6 text-center">Supplements offer a convenient and accessible way to ensure a consistent intake of essential nutrients.</p>

    <p className="text-[#f5f5f8] text-sm text-center w-full font-custom  font-semibold pb-8">Learn More</p>
    </div>
    </div></div>
    </div>
      </div>
    </div>
    </div>
  </div>
  </div>
  </div>
  )
}

export default NutiritionalIntegration











{/* <div style={{ top: `${height2+height1+400}px` }} className="absolute w-full bg-black overflow-hidden  " >
    <div  className=" h-[130vh] custom-container  relative opacity-[100%]   ">

    <div
          className=" stickyOpacity   custom-sticky-box  top-[20.8rem] "
          id="customStickyBox"
        >
          <div className="flex gap-x-4  ">
            <div className="w-[calc(100%/6)]   translate-y-[-50%] " style={{opacity}} >
              <div className="flex justify-end ">
             <div className="w-[80px] h-[80px] overflow-hidden bg-[#0f1014] rounded-xl flex justify-center items-center">
                <img className="w-full h-full" src="/src/images/100012.svg" alt="" />
              </div></div>
              <div className="flex justify-center pt-12">
              <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="h-full w-full   rounded-xl" src="/src/images/100034.svg" alt="" />
              </div></div>
            </div>
            <div className="w-[calc(100%/6)] translate-y-[0%] translate-x-[-25%]" style={{opacity}}  >
            <div className="flex justify-end ">
            <div className="w-[80px] h-[80px]  bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full" src="/src/images/10003.svg" alt="" />
              </div></div>
              <div className="flex justify-center pt-12">
              <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">

              <img className="w-full h-full rounded-xl" src="/src/images/100017.svg" alt="" />
              </div></div>
            </div>
            <div className="w-[calc(100%/6)] translate-y-[25%] translate-x-[-45%]" style={{opacity}} >
            <div className="flex justify-end ">
            <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">

            <img className="w-full h-full rounded-xl" src="/src/images/100026.svg" alt="" />
              </div>
              </div>
              <div className="flex justify-center pt-12 ">
              <div className="w-[80px] h-[80px] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/10007.svg" alt="" />
              </div>
              </div>
            </div>
            <div className="w-[calc(100%/6)]  translate-y-[0%] translate-x-[-35%]" style={{opacity}} >
            <div className="flex justify-end ">
            <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full" src="/src/images/100025.svg" alt="" />
              </div>
              </div>
              <div className="flex justify-center pt-12 ">
              <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">

                  <img className="w-full h-full " src="/src/images/100010.svg" alt="" />
              </div>
              </div>
            </div>
            <div className="w-[calc(100%/6)]" style={{opacity}}>
            <div className="flex justify-end translate-y-[-35%] translate-x-[-30%] ">
            <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/100035.svg" alt="" />
              </div></div>
              <div className="flex justify-center pt-12 translate-y-[-35%] translate-x-[-45%] ">
              <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/22.svg" alt="" />
              </div></div>
            </div>
            <div className="w-[calc(100%/6)] " style={{opacity}}>
            <div className="flex justify-end translate-y-[-75%] translate-x-[-75%]">
            <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/10001.svg" alt="" />
              </div></div>
              <div className="flex justify-end translate-y-[0%] translate-x-[-25%]">
            <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/100031.svg" alt="" />
              </div></div>
              <div className="flex justify-center pt-12 translate-y-[35%] translate-x-[-100%]">
              <div className="w-[80px] h-[80px] bg-[#0f1014] rounded-xl flex justify-center items-center">
              <img className="w-full h-full rounded-xl" src="/src/images/100013.svg" alt="" />
              </div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="section2">
        <div className=" max-w-md sm:max-w-xl lg:max-w-6xl mx-auto px-8 py-8 lg:py-32 lg:px-8  ">
          <h1 className="text-[20px] font-custom font-meduim text-[#47ebeb] pb-3 ">
            Featured Products{" "}
          </h1>
          <h3 className="text-4xl lg:text-7xl font-custom text-[#FCFCFCFC] font-semibold leading-[1.2]  lg:leading-[70px]">
            Discover Our <br />
            Featured Products
            <br />
            for Optimal Fitness.
          </h3>
          <p className="text-lg lg:text-xl font-custom leading-[1.3] lg:leading-[29px] text-[#81859f] font-meduim pt-4 lg:pt-8">
            Explore our curated selection of premium supplements designed to
            optimize your
            <br /> fitness journey, from muscle-building protein blends to
            advanced recovery formulas.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-12 pb-24">
            <div className="bg-[#090910] shadows  px-8 py-4 rounded-[1rem] border-solid border-[1px] border-[#9D9DFF0D]">
              <h1 className="py-2 font-custom font-semibold text-xl  lg:text-[1.6rem] text-white">
                MuscleMax Pro <br className="lg:hidden"/> Protein Powder
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom  text-[#81859f]">
                Packed with essential amino acids and BCAAs, MuscleMax Pro
                supports optimal recovery and growth.
              </p>
              <div className="py-8   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
            <div className=" px-8 py-4 rounded-[1rem] border-solid border-[1px] bg-[#090910] shadows border-[#9D9DFF0D] ">
              <h1 className="py-2 font-semibold text-xl lg:text-[1.6rem]  font-custom text-white ">
                RecoverX Post-Workout <br className="lg:hidden"/>Formula
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom  text-[#81859f]">
                Formulated with a perfect blend of carbohydrates and amino
                acids, it helps replenish energy stores and reduces post-workout
                muscle soreness.
              </p>
              <div className="py-2   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
            <div className="bg-[#090910] shadows px-8 py-4 rounded-[1rem] border-solid border-[1px] border-[#9D9DFF0D] ">
              <h1 className="py-2 font-semibold font-custom text-xl lg:text-[1.6rem]  text-white ">
                Energize Plus<br className="lg:hidden"/> Pre-Workout Boost
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom font-medium text-[#81859f]">
                A potent pre-workout formula designed to enhance energy levels,
                focus, and endurance, ensuring peak performance in every
                session.
              </p>
              <div className="py-2   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Brands />

    */}
