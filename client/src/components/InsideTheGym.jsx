import { useEffect,useState , useRef} from 'react';
const InsideTheGym = ({height1,height,onHeightChange2}) => {
    const [scrollPosition, setScrollPosition] = useState(0)

const [isScrolled44, setIsScrolled44] = useState(false);
const [isScrolled55, setIsScrolled55] = useState(false);
const [isScrolled66, setIsScrolled66] = useState(false);
const elementRef = useRef(null);
const resizeTimeoutRef = useRef(null);
useEffect(() => {
  const handleScroll = () => {
    const targetElement44 = document.getElementById('scrollTarget44');


    if (targetElement44) {
      const topPosition44 = targetElement44.getBoundingClientRect().top+200;
      setIsScrolled44(topPosition44 < window.innerHeight);
    }

  };

  window.addEventListener('scroll', handleScroll);
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);
useEffect(() => {
  const handleScroll = () => {
    const targetElement55 = document.getElementById('scrollTarget55');


    if (targetElement55) {
      const topPosition55 = targetElement55.getBoundingClientRect().top+200;
      setIsScrolled55(topPosition55 < window.innerHeight);
    }

  };

  window.addEventListener('scroll', handleScroll);
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);
useEffect(() => {
  const handleScroll = () => {
    const targetElement66 = document.getElementById('scrollTarget66');


    if (targetElement66) {
      const topPosition66 = targetElement66.getBoundingClientRect().top+200;
      setIsScrolled66(topPosition66 < window.innerHeight);
    }

  };

  window.addEventListener('scroll', handleScroll);
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);


useEffect(() => {
  let ticking = false

  const updateScrollPosition = () => {
    setScrollPosition(window.scrollY)
  }

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollPosition()
        ticking = false

      })

      ticking = true
    }
  }

  window.addEventListener("scroll", handleScroll)

  return () => {
    window.removeEventListener("scroll", handleScroll)
  }
}, [scrollPosition])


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

    // <div className={` boxes   absolute top-[${height1+height}px] w-full z-20 `} >
    <div
    ref={elementRef}
    style={{ top: `${(height1 +height)-(530+530)}px` }}
    className="boxes absolute w-full z-10  "
  >
<div className=" w-full px-0  lg:px-12 ">
  <div className="relative  h-[120vh]  xs:h-[150vh] md-[180vh] "><div className="   sticky  z-[99]"><h6 className=" text-lg md:text-xl text-[#FFB800] font-custom text-center">Inside the gym</h6><h2 className="text-[#FCFCFC] text-[2.6rem] md:text-6xl lg:text-7xl  text-center font-semibold font-custom ">How we work.</h2><p className="text-base md:text-md  mt-2 mx-auto  max-w-lg md:text-xl text-[#81859F] text-center font-custom">At Golden Gym, build strength, enhance endurance, and transform   through diverse, dynamic workouts tailored for you..</p></div></div>
<div className="container mx-auto py-4 rounded-lg    ">
    {/* <div className="max-w-md sm:max-w-xl lg:max-w-6xl px-6  lg:px-14 py-8"> */}
    <div className=" py-12 max-w-md mx-auto sm:max-w-xl md:max-w-7xl md:px-8 md:pt-24 lg:max-w-full xl:mr-0 2xl:col-span-2 ">
<div className="flex justify-between pt-0 lg:pt-32 flex-col lg:flex-row items-start ">
<div className=" w-full lg:hidden card27 img card27 image-container shadown border-[1px] overflow-hidden"><div className="   h-full w-full "><img className={` rounded-lg shadow-xl md:h-[27rem] sm:object-cover h-72  w-full  object-center lg:hidden `} src="/src/images/téléchargement.jpg" /></div></div>
<div id='scrollTarget44'  className="h-[527.47px]   w-[521.68px] hidden lg:block rounded-[2rem] card27 img card27 image-container shadown"><div className="image-container h-full"><img className={`h-[100vh] xl:h-auto w-full transition-transform duration-[1s]${isScrolled44 ? ' translate-y-[-10%]  ' : ''} `} src="/src/images/téléchargement.jpg" alt="" /></div></div>
{/* <div  className="hidden lg:block lg:h-[587.47px] w-[521.68px]  card27 img card27 image-container shadown border-[1px] overflow-hidden"><div className=" image-container   w-full  ">< img id='scrollTarget4' className={`${isScrolled4   ? ' lg:translate-y-[-10%]  ' : 'lg:translate-y-[15%] '}      transition-transform duration-[1s] $`} src="/src/images/téléchargement.jpg" alt="" /></div></div> */}
<div className=" py-8 md:py-16  lg:py-32 "><h3 className="text-[#FCFCFC] text-2xl  md:text-[20px]  lg:text-[26px] lg:mb-4 mb-2 font-semibold font-custom">Strength Training</h3><h2 className="text-xl   lg:text-xl font-semibold font-custom text-[#FCFCFC] mb-2">Muscle Growth </h2><h6 className="  text-base text-[#FCFCFC] mb-2 font-semibold font-custom">biceps exercises</h6><p className=" text-sm lg:text-base font-custom text-[#81859F]">Biceps exercises, such as curls, stimulate <br/> muscle fibers, promoting hypertrophy and<br/> contributing to increased muscle size.</p><h2 className="text-base text-[#FCFCFC] mb-2 font-semibold font-custom">Strength Development</h2><p className="text-sm  lg:text-base text-[#81859F] font-custom">Regular biceps training enhances overall upper<br/> body strength, supporting daily activities and <br/>other resistance exercises.</p><h2 className="mt-4 text-[16px] text-[#FCFCFC] mb-2 font-semibold font-custom">Aesthetic Definition</h2><p className="text-[14px]  lg:text-[16px] text-[#81859F] font-custom">Well-developed biceps contribute to a balanced <br/> and aesthetically pleasing physique, particularly<br/> in the arms.</p></div>
</div>
<div className="flex justify-between py-16 lg:pt-32 flex-col lg:flex-row items-start">
<div className=" w-full lg:hidden card27 img card27 image-container shadown border-[1px] overflow-hidden"><div className="   h-full w-full "><img className={` rounded-lg shadow-xl h-72 md:h-[27rem]   w-full sm:object-cover object-center lg:hidden `} src="src/images/Julian Edelman gets to work in new Samsonite commercial.jpg" /></div></div>
<div className="lg:h-[587.47px] w-[521.68px]  hidden card27 img card27 image-container shadown  "><div className="image-container h-full"><img className={`h-[120vh]  transition-transform  duration-[1s] ${scrollPosition >=  7248 ? ' translate-y-[-10%]' : ''}`} src="src/images/Julian Edelman gets to work in new Samsonite commercial.jpg" alt="" /></div></div>
<div className=" px-0 lg:ps-16 py-8 md:py-16 lg:pt-24   "><h3 className="text-[#FCFCFC] text-2xl   mb-4 md:text-[20px] lg:text-[26px] lg:mb-4 leading-[30px]  font-semibold font-custom  ">Physical Fitness</h3><h6 className="lg:text-[16px] text-[#FCFCFC] mb-2 font-semibold font-custom">cardio exercises.</h6><p className="text-[16px] font-custom text-[#81859F] mb-3">Exercise improves overall physical <br/> fitness, including cardiovascular <br/> endurance, strength, flexibility,<br/> and body composition.</p><h6 className="text-[16px] font-semibold font-custom lg:text-[16px] text-[#FCFCFC] mb-2">Weight Management</h6><p className="text-14 lg:text-[16px] font-custom text-[#81859F] mb-4">Regular physical activity plays <br/> a key role in weight management<br/>  by burning calories and supporting <br/>a healthy metabolism.</p><h6 className="font-semibold font-custom  text-[#FCFCFC] text-[16px] mb-2">Mental Health</h6><p className="text-14 lg:text-[16px] text-[#81859F] font-custom">Exercise is associated with <br/> improved  mood, reduced stress <br/>and anxiety, and enhanced cognitive function.</p></div>
<div id='scrollTarget55'  className="h-[527.47px] w-[521.68px] hidden lg:block rounded-[2rem] card27 img card27 image-container shadown"><div className="image-container h-full"><img className={`h-[100vh] xl:h-auto w-full transition-transform duration-[1s]${isScrolled55 ? ' translate-y-[-10%]  ' : ''} `} src="src/images/Julian Edelman gets to work in new Samsonite commercial.jpg" alt="" /></div></div>
{/* <div className="hidden lg:block lg:h-[587.47px] w-[521.68px]   card27 img card27 image-container shadown  "><div className="image-container h-full"><img className={`h-[120vh] w-full transition-transform duration-[1s] ${scrollPosition >=  7248 ? ' translate-y-[-10%]  ' : ''}`} src="src/images/Julian Edelman gets to work in new Samsonite commercial.jpg" alt="" /></div></div> */}
</div>

<div className="flex justify-between pt-0 lg:pt-32 pb-0 flex-col lg:flex-row ">
<div className=" w-full lg:hidden card27 img card27 image-container shadown border-[1px] overflow-hidden"><div className="   h-full w-full "><img className={` rounded-lg shadow-xl md:h-[27rem] h-72 w-full object-cover object-center lg:hidden `} src="src/images/téléchargement (1).jpg" /></div></div>
<div id='scrollTarget66'  className="h-[527.47px] w-[521.68px] hidden lg:block rounded-[2rem] card27 img card27 image-container shadown"><div className="image-container h-full"><img className={`h-[100vh] xl:h-auto w-full transition-transform duration-[1s]${isScrolled66 ? ' translate-y-[-10%]  ' : ''} `} src="src/images/téléchargement (1).jpg" alt="" /></div></div>
{/* <div className="lg:h-[587.47px] w-[521.68px] hidden lg:block  card27 img card27 image-container shadown "><div className="image-container h-full"><img className={`opacity-[70%] transition-transform duration-[1s] ${scrollPosition >=  7994 ? ' translate-y-[-10%]  ' : ''} `}   src="src/images/téléchargement (1).jpg" alt="" /></div></div> */}
<div className="  md:py-16 py-4 lg:py-14"><h3 className="text-[#FCFCFC] text-2xl lg:text-[26px]  mb-4 leading-[30px] font-semibold font-custom ">Arm Strength</h3><h6 className=" text-[16px] text-[#FCFCFC] mb-2 font-semibold font-custom">Triceps exercises.</h6><p className="text-[16px] text-[#81859F] font-custom mb-3">Triceps exercises, such<br/> as tricep dips and extensions,<br/> focus on strengthening the muscles<br/> on the back of the upper arm,<br/> contributing to overall arm strength.</p><h6 className="text-[16px] text-[#FCFCFC] mb-2 font-semibold font-custom">Improved Pushing Power.</h6><p className="text-[14px] font-custom  lg:text-[16px] text-[#81859F] ">Strong triceps are crucial for various <br/> pushing movements, including bench<br/> presses and overhead presses,<br/> enhancing upper body pushing power.</p><h6 className="font-semibold font-custom  text-[16px] text-[#FCFCFC] my-3 ">Functional Movements</h6><p className="text-14 lg:text-[16px] text-[#81859F] font-custom">Triceps strength is important for daily<br/> activities that involve pushing or <br/> extending the arms, such as pushing<br/> open a door or lifting objects overhead.</p><h6 className="text-[16px] font-semibold font-custom text-[#FCFCFC]"></h6></div>
</div>
</div></div> </div>
</div>


  )
}

export default InsideTheGym
